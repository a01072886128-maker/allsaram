const sidebarItems = [
  { label: '요약 대시보드', active: true },
  { label: 'AI 노쇼 탐지' },
  { label: '예약 관리' },
  { label: '고객 리포트' },
  { label: '메뉴 등록' },
  { label: '리워드 설정' },
  { label: '커뮤니티' },
]

const riskReservations = [
  { name: '김세은', time: '오늘 19:30 · 4명', risk: '높음', reason: '최근 3회 예약 취소' },
  { name: '박준형', time: '오늘 20:00 · 2명', risk: '중간', reason: '선결제 미완료' },
  { name: '이수아', time: '내일 12:30 · 3명', risk: '낮음', reason: '첫 예약' },
]

const todayHighlights = [
  { title: '오늘 확정 예약', value: '36건', trend: '+12%', tone: 'text-emerald-300' },
  { title: '예상 노쇼', value: '3건', trend: '-1건', tone: 'text-rose-300' },
  { title: '도착 체크인', value: '28건', trend: '+6건', tone: 'text-sky-300' },
]

const activityFeed = [
  { title: '리워드 쿠폰 자동 발급', body: 'VIP 등급 고객 8명에게 10% 할인 쿠폰을 발송했어요.', time: '5분 전' },
  { title: 'AI 음성 예약 접수', body: '김현진님이 11월 5일 19:00 예약을 완료했어요.', time: '20분 전' },
  { title: '커뮤니티 관심글 증가', body: '오늘 인기 글이 45개의 반응을 받았어요.', time: '1시간 전' },
]

const riskTone: Record<string, string> = {
  높음: 'text-rose-400 bg-rose-400/10 border border-rose-400/30',
  중간: 'text-amber-300 bg-amber-300/10 border border-amber-300/20',
  낮음: 'text-emerald-300 bg-emerald-300/10 border border-emerald-300/20',
}

export function OwnerDashboard() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[280px_1fr]">
      <aside className="flex flex-col gap-8 rounded-3xl border border-white/5 bg-slate-950/40 p-6">
        <header className="flex flex-col gap-2">
          <span className="text-sm text-slate-400">올사람 오너 로그인</span>
          <h2 className="text-2xl font-semibold text-white">사장님 대시보드</h2>
        </header>
        <nav className="space-y-2">
          {sidebarItems.map((item) => (
            <button
              key={item.label}
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition ${
                item.active
                  ? 'bg-brand-gradient text-white shadow-subtle'
                  : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
              }`}
              type="button"
            >
              <span>{item.label}</span>
              {item.active && <span className="text-xs text-white/80">실시간</span>}
            </button>
          ))}
        </nav>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-medium text-white">오늘의 추천 액션</p>
          <p className="mt-2 text-slate-300">노쇼 위험 고객에게 안심 알림을 지금 보내보세요.</p>
          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            안심 알림 보내기
          </button>
        </div>
      </aside>

      <section className="relative flex flex-col gap-8">
        <header className="overflow-hidden rounded-[28px] border border-white/10 bg-brand-gradient px-8 py-10 text-white shadow-subtle">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-white/80">AI 노쇼 탐지 현황</p>
              <h1 className="mt-2 text-3xl font-semibold">오늘 예약, 지금 완벽하게 관리하고 있어요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-sm font-medium">
              <span>예상 노쇼 감소율</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">-72%</span>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {todayHighlights.map((item) => (
              <div key={item.title} className="rounded-3xl bg-white/10 px-6 py-5 text-sm backdrop-blur">
                <p className="text-white/80">{item.title}</p>
                <p className="mt-2 text-2xl font-semibold">{item.value}</p>
                <span className={`mt-3 inline-flex rounded-full px-3 py-1 text-xs ${item.tone}`}>
                  {item.trend}
                </span>
              </div>
            ))}
          </div>
        </header>

        <div className="grid gap-8 lg:grid-cols-2">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">실시간 예약 현황</h3>
                <p className="mt-1 text-sm text-slate-400">노쇼 위험도에 따라 즉시 조치할 수 있어요.</p>
              </div>
              <button type="button" className="text-sm font-medium text-slate-300 hover:text-white">
                전체 보기
              </button>
            </div>
            <div className="mt-5 space-y-3">
              {riskReservations.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center justify-between rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 transition hover:border-white/10"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{item.name}</p>
                    <p className="text-xs text-slate-400">{item.time}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${riskTone[item.risk]}`}>
                      위험도 {item.risk}
                    </span>
                    <p className="hidden text-xs text-slate-400 sm:block">{item.reason}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">AI 인사이트</h3>
                <p className="mt-1 text-sm text-slate-400">오늘 자동으로 생성된 제안이에요.</p>
              </div>
              <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-xs font-semibold text-emerald-300">
                자동 추천
              </span>
            </header>
            <ul className="mt-5 space-y-4 text-sm text-slate-200">
              <li className="rounded-2xl bg-white/[0.03] p-4">
                <p className="font-semibold text-white">퇴근 시간 노쇼 위험↑</p>
                <p className="mt-2 leading-6 text-slate-300">
                  19~20시 예약 고객 중 직장인 비중이 높아 노쇼 확률이 12% 상승했어요. 17시에 알림 메시지를 예약해보세요.
                </p>
              </li>
              <li className="rounded-2xl bg-white/[0.03] p-4">
                <p className="font-semibold text-white">테이블 회전율 최적화</p>
                <p className="mt-2 leading-6 text-slate-300">
                  단체 좌석의 평균 체류 시간이 18분 길어졌어요. 겹치는 예약에는 10분 간격을 두도록 추천합니다.
                </p>
              </li>
            </ul>
          </article>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div className="rounded-[24px] border border-white/5 bg-slate-950/70 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">오늘의 타임라인</h3>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                CSV 다운로드
              </button>
            </header>
            <ul className="mt-5 space-y-4 text-sm">
              {activityFeed.map((item) => (
                <li
                  key={item.title}
                  className="flex items-start gap-3 rounded-2xl bg-white/[0.02] px-4 py-3 text-slate-200"
                >
                  <span className="mt-1 h-2.5 w-2.5 flex-none rounded-full bg-emerald-400/70" />
                  <div className="flex-1">
                    <p className="font-semibold text-white">{item.title}</p>
                    <p className="mt-1 text-slate-300">{item.body}</p>
                  </div>
                  <span className="text-xs text-slate-500">{item.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] border border-white/5 bg-slate-950/70 p-6 shadow-subtle">
            <header className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">즐겨찾는 액션</h3>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                관리하기
              </button>
            </header>
            <div className="grid gap-3 text-sm">
              <button
                type="button"
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                금요일 단골 고객 리마인드 발송
              </button>
              <button
                type="button"
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                예약 마감 시간 조정하기
              </button>
              <button
                type="button"
                className="rounded-2xl border border-white/[0.08] bg-white/[0.02] px-4 py-3 text-left text-slate-200 transition hover:border-white/20 hover:text-white"
              >
                AI 음성 인사말 업데이트
              </button>
            </div>
          </div>
        </section>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="AI 노쇼 경고"
          className="pointer-events-none absolute -top-6 right-6 flex w-80 flex-col gap-3 rounded-[24px] border border-rose-400/20 bg-slate-950/95 p-6 shadow-2xl shadow-rose-500/30"
        >
          <p className="text-xs font-medium text-rose-300">AI 노쇼 경고</p>
          <h4 className="text-lg font-semibold text-white">고위험 고객이 2시간 후 방문 예정이에요.</h4>
          <p className="text-sm text-slate-300">
            박준형님에게 보증 안내 메시지를 보내고, 대기 고객에게 빈 좌석 알림을 추천할까요?
          </p>
          <div className="flex gap-2 text-sm">
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white transition hover:bg-white/15"
            >
              나중에
            </button>
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl bg-rose-500 px-4 py-2 font-semibold text-white transition hover:bg-rose-400"
            >
              지금 실행
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
