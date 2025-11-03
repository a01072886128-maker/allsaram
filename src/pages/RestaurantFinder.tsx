const filterChips = ['전체', '제로 디파짓', '공유 예약 가능', 'AI 추천', '3인 이상', '야간 영업']

const restaurantList = [
  { name: '올사람 가든 성수', distance: '도보 4분', tags: ['제로 디파짓', '공유 예약'], rating: '4.9', status: '예약 여유' },
  { name: '보랏빛 다이닝 라운지', distance: '지하철 2정거장', tags: ['AI 추천', '프라이빗룸'], rating: '4.7', status: '혼잡 주의' },
  { name: '초록집 테이블', distance: '도보 9분', tags: ['채식', '점심 특선'], rating: '4.8', status: '즉시 예약' },
]

const statusTone: Record<string, string> = {
  '예약 여유': 'bg-emerald-500/20 text-emerald-300',
  '혼잡 주의': 'bg-amber-500/20 text-amber-200',
  '즉시 예약': 'bg-sky-500/20 text-sky-200',
}

export function RestaurantFinder() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">위치 기반 추천</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">올사람이 찾은 주변 맛집</h2>
        </header>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-semibold text-white">AI 탐색 메모</p>
          <p className="mt-2 text-slate-300">현재 위치 반경 1km 이내 확정률 높은 매장 6곳을 추천했어요.</p>
        </div>
        <section className="space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">필터</h3>
          <div className="flex flex-wrap gap-2">
            {filterChips.map((chip, index) => (
              <button
                key={chip}
                type="button"
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  index === 0
                    ? 'bg-brand-gradient text-white shadow-subtle'
                    : 'border border-white/10 bg-white/[0.02] text-white/80 hover:bg-white/[0.08]'
                }`}
              >
                {chip}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">성수동 · 오늘 저녁</p>
              <h1 className="mt-2 text-3xl font-semibold">노쇼 걱정 없는 예약 가능한 매장만 모았어요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>AI 추천 지수</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">92</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            공실률 데이터, 리뷰 신뢰도, 노쇼 예방 시스템을 종합해 신뢰 가능한 매장만 보여드려요.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">맞춤 추천 리스트</h3>
              <button type="button" className="text-xs text-white/80">
                지도 열기
              </button>
            </header>
            <ul className="mt-5 space-y-4 text-sm text-slate-200">
              {restaurantList.map((restaurant) => (
                <li key={restaurant.name} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <p className="text-base font-semibold text-white">{restaurant.name}</p>
                      <p className="text-xs text-slate-400">{restaurant.distance}</p>
                      <div className="mt-2 flex flex-wrap gap-2 text-xs">
                        {restaurant.tags.map((tag) => (
                          <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-white/80">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-lg font-semibold text-white">{restaurant.rating}</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone[restaurant.status]}`}>
                        {restaurant.status}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-400">
                    <span>#AI무인응대</span>
                    <span>#테이블 6개</span>
                    <span>#오늘 예약 18건</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <aside className="space-y-4">
            <article className="relative overflow-hidden rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">실시간 지도</h3>
              <p className="mt-2 text-slate-400">예약 확정률이 높은 매장을 밝은 색으로 표시했어요.</p>
              <div className="mt-4 h-56 rounded-2xl bg-gradient-to-br from-brand/50 via-slate-800 to-accent/40">
                <div className="flex h-full items-center justify-center text-xs text-slate-200">
                  지도가 여기에 표시됩니다
                </div>
              </div>
            </article>
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">예약 리마인드</h3>
              <p className="mt-2 text-slate-300">
                “예약 확정 후 AI가 동행자에게 자동 알림을 보내고, 방문 30분 전에 다시 확인합니다.”
              </p>
              <button
                type="button"
                className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                알림 예시 보기
              </button>
            </article>
          </aside>
        </div>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="예약 요약"
          className="pointer-events-none absolute -bottom-6 right-6 w-[320px] rounded-[24px] border border-white/10 bg-slate-950/95 p-5 text-sm text-slate-200 shadow-2xl shadow-emerald-500/30"
        >
          <p className="text-xs font-semibold text-accent">예약 미리보기</p>
          <p className="mt-2 text-sm text-white">“올사람 가든 성수”</p>
          <p className="text-xs text-slate-400">오늘 19:30 · 3명 · 공유 예약</p>
          <div className="mt-3 space-y-2 rounded-2xl bg-white/[0.04] p-3 text-xs text-slate-300">
            <p>· 동행자에게 방문 전 알림 자동 전송</p>
            <p>· 노쇼 발생 시 예비 고객에게 즉시 안내</p>
          </div>
          <div className="mt-3 flex gap-2 text-xs">
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 font-semibold text-white transition hover:bg-white/15"
            >
              공유하기
            </button>
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl bg-emerald-500 px-3 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400"
            >
              예약 확정
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
