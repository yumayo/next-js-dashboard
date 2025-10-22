import { getCounter, incrementCounter, decrementCounter } from './actions'

export default async function Counter() {
  const value = await getCounter()

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center w-full">
          <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50">
            Counter Page
          </h1>
          <p className="text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            データベースを使用したカウンター
          </p>

          <div className="flex flex-col items-center gap-8 mt-8">
            <div className="text-6xl font-bold text-black dark:text-zinc-50">
              {value}
            </div>

            <div className="flex gap-4">
              <form action={decrementCounter}>
                <button
                  type="submit"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-red-500 text-white text-3xl font-bold transition-colors hover:bg-red-600"
                >
                  -
                </button>
              </form>

              <form action={incrementCounter}>
                <button
                  type="submit"
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-500 text-white text-3xl font-bold transition-colors hover:bg-blue-600"
                >
                  +
                </button>
              </form>
            </div>
          </div>

          <a
            href="/"
            className="mt-8 flex h-12 w-full items-center justify-center rounded-full border border-solid border-black/[.08] px-5 transition-colors hover:border-transparent hover:bg-black/[.04] dark:border-white/[.145] dark:hover:bg-[#1a1a1a] md:w-[158px]"
          >
            ホームに戻る
          </a>
        </div>
      </main>
    </div>
  )
}
