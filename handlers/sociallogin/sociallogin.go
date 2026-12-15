// Package sociallogin is the demo's social login handlers: no Laravel
// authentication and no user registration. The profile returned by the
// provider is flashed to the session once and shown on the welcome page,
// then discarded.
package sociallogin

import (
	"encoding/json"
	"errors"

	"go.laravel.com/auth/social"
	"go.laravel.com/web"
)

func Redirect(r *web.Request) *web.Response {
	return social.Redirect(r, social.Provider(r.PathValue("provider")))
}

func Callback(r *web.Request) *web.Response {
	profile, err := social.User(r, social.Provider(r.PathValue("provider")))
	if errors.Is(err, social.ErrDenied) {
		return web.Redirect("/")
	}
	if err != nil {
		return web.Fail(err)
	}

	// Only the fields the welcome page shows; never the access token or
	// the raw provider payload. LINE has no email in the Go package
	// (LINE only issues it in the ID token), so Email stays empty there.
	shown := map[string]any{
		"provider":      string(profile.Provider),
		"id":            profile.ID,
		"name":          nilIfEmpty(profile.Name),
		"nickname":      nilIfEmpty(profile.Nickname),
		"email":         nilIfEmpty(profile.Email),
		"emailVerified": nil,
		"avatar":        nilIfEmpty(profile.Avatar),
	}
	if profile.Email != "" {
		shown["emailVerified"] = profile.EmailVerified
	}

	encoded, err := json.Marshal(shown)
	if err != nil {
		return web.Fail(err)
	}

	return web.Redirect("/").With("profile", string(encoded))
}

func nilIfEmpty(value string) any {
	if value == "" {
		return nil
	}

	return value
}
