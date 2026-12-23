// Demo page for laravel-go-social: try GitLab / Discord / LINE / Amazon login.
// No Laravel authentication and no user registration; the profile returned
// by the provider is shown here once and then discarded.
interface Profile {
    provider: string;
    id: string;
    name: string | null;
    nickname: string | null;
    email: string | null;
    emailVerified: boolean | null;
    avatar: string | null;
}

interface Props {
    laravelVersion: string;
    profile?: string | null;
}

const providers: { id: string; label: string; className: string; disabled?: boolean }[] = [
    { id: 'gitlab', label: 'Log in with GitLab', className: 'bg-[#fc6d26] hover:bg-[#e24329]' },
    { id: 'discord', label: 'Log in with Discord', className: 'bg-[#5865f2] hover:bg-[#4752c4]' },
    { id: 'line', label: 'Log in with LINE', className: 'bg-[#06c755] hover:bg-[#05a648]' },
    // Amazon login was verified working on 2026-12-23, but the button is
    // disabled in this demo: an unused Amazon Developer account can be
    // deleted, so the demo credentials may stop working at any time.
    { id: 'amazon', label: 'Log in with Amazon', className: 'bg-[#ff9900]', disabled: true },
];

export default function Welcome({ laravelVersion, profile }: Props) {
    const user: Profile | null = profile ? JSON.parse(profile) : null;

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#FDFDFC] p-6 font-['Instrument_Sans',ui-sans-serif,system-ui,sans-serif] text-[#1b1b18] antialiased">
            <main className="w-full max-w-md rounded-lg bg-white p-8 shadow-[inset_0px_0px_0px_1px_rgba(26,26,0,0.16)]">
                <h1 className="mb-2 text-xl font-semibold">Laravel Go Social Demo</h1>
                <p className="mb-6 text-sm text-[#706f6c]">
                    A live demo of laravel-go-social. Log in to see the profile returned by the provider, shown here
                    once. No account is created.
                    <br />
                    laravel-go-social
                    の動作デモです。ログインするとプロバイダーから取得したプロフィールをその場で表示します。ユーザー登録は行われません。
                </p>

                <div className="flex flex-col gap-3">
                    {providers.map((provider) =>
                        provider.disabled ? (
                            <button
                                key={provider.id}
                                type="button"
                                disabled
                                aria-disabled="true"
                                title="Verified working on 2026-12-23, but disabled in this demo"
                                className={`cursor-not-allowed rounded-sm px-5 py-2.5 text-center text-sm font-medium text-white opacity-50 ${provider.className}`}
                            >
                                {provider.label} (disabled)
                            </button>
                        ) : (
                            <a
                                key={provider.id}
                                href={`/auth/${provider.id}/redirect`}
                                className={`rounded-sm px-5 py-2.5 text-center text-sm font-medium text-white ${provider.className}`}
                            >
                                {provider.label}
                            </a>
                        ),
                    )}
                </div>

                <p className="mt-4 text-xs text-[#706f6c]">
                    Amazon login was verified working on 2026-12-23, but the button is disabled in this demo because an
                    unused Amazon Developer account can be deleted, so the demo credentials may stop working.
                    <br />
                    Amazonログインは2026-12-23に実機確認済みですが、Amazon
                    Developerアカウントが未使用で削除されることがあるため、このデモではボタンを無効化しています。
                </p>

                {user && (
                    <section className="mt-8 border-t border-[#e3e3e0] pt-6">
                        <h2 className="mb-4 font-medium">Profile ({user.provider})</h2>
                        <div className="flex items-center gap-4">
                            {user.avatar && <img src={user.avatar} alt="" className="h-16 w-16 rounded-full" />}
                            <dl className="text-sm">
                                <div>
                                    <dt className="inline text-[#706f6c]">Name: </dt>
                                    <dd className="inline">{user.name ?? '-'}</dd>
                                </div>
                                <div>
                                    <dt className="inline text-[#706f6c]">Nickname: </dt>
                                    <dd className="inline">{user.nickname ?? '-'}</dd>
                                </div>
                                <div>
                                    <dt className="inline text-[#706f6c]">Email: </dt>
                                    <dd className="inline">
                                        {user.email ?? '-'}
                                        {user.email && (user.emailVerified ? ' (verified)' : ' (unverified)')}
                                    </dd>
                                </div>
                                <div>
                                    <dt className="inline text-[#706f6c]">ID: </dt>
                                    <dd className="inline">{user.id}</dd>
                                </div>
                            </dl>
                        </div>
                    </section>
                )}

                <p className="mt-8 text-sm text-[#706f6c]">Laravel Go {laravelVersion}</p>
            </main>
        </div>
    );
}
