const groupReservations = [
  {
    title: '저녁 약속 공유 방',
    host: '박서준',
    time: '오늘 19:30',
    seats: '4명 중 3명 참여',
    tags: ['실시간 채팅', '보증 완료'],
  },
  {
    title: '성수 브런치 모임',
    host: '김서윤',
    time: '내일 11:00',
    seats: '6명 중 2명 남음',
    tags: ['리워드 적립', 'AI 리마인드'],
  },
  {
    title: '야간 산책 후 맛집',
    host: '이현우',
    time: '금요일 21:00',
    seats: '5명 중 신규 모집',
    tags: ['제로 디파짓', '멘토 참여'],
  },
]

const sharedChecklist = [
  '동행자 연락처 자동 수집',
  '참여자별 체크인 확인',
  '노쇼 경고 단계 공유',
  '리워드 포인트 분배',
]

export function SharedReservation() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">공유 예약</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">함께 예약하고 계속 연결되는 모임</h2>
        </header>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-semibold text-white">공유 예약 팁</p>
          <p className="mt-2 text-slate-300">동행자가 체크인을 완료하면 노쇼 가능성이 80% 이상 줄어들어요.</p>
        </div>
        <section className="space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">진행 체크리스트</h3>
          <ul className="space-y-2">
            {sharedChecklist.map((item) => (
              <li key={item} className="flex items-center gap-2 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-slate-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">실시간 공유 예약 보드</p>
              <h1 className="mt-2 text-3xl font-semibold">함께 방문할 동행자를 쉽게 초대하세요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>참여 중인 모임</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">3개</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            참여자별로 체크인이 연결돼서 노쇼가 발생하면 즉시 대기 리스트에게 알림이 전송돼요.
          </p>
        </header>

        <section className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">참여 가능한 모임</h3>
              <p className="text-sm text-slate-400">AI가 신뢰도가 높은 호스트를 추천해요.</p>
            </div>
            <button type="button" className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
              새 모임 만들기
            </button>
          </header>
          <ul className="mt-5 grid gap-4 text-sm text-slate-200 lg:grid-cols-3">
            {groupReservations.map((group) => (
              <li key={group.title} className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-sm font-semibold text-white">{group.title}</p>
                <p className="mt-1 text-xs text-slate-400">호스트 · {group.host}</p>
                <p className="mt-2 text-xs text-slate-400">{group.time}</p>
                <p className="mt-1 text-xs text-emerald-300">{group.seats}</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {group.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-white/80">
                      {tag}
                    </span>
                  ))}
                </div>
                <button
                  type="button"
                  className="mt-4 w-full rounded-2xl bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  참여 신청
                </button>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">동행자별 체크인 진행 상황</h3>
              <button type="button" className="text-xs text-white/80">
                전체 보기
              </button>
            </header>
            <div className="mt-5 space-y-3 rounded-2xl bg-white/[0.02] p-4 text-xs text-slate-200">
              <div className="flex items-center justify-between">
                <span>박서준</span>
                <span className="rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-300">체크인 완료</span>
              </div>
              <div className="flex items-center justify-between">
                <span>이유진</span>
                <span className="rounded-full bg-amber-500/20 px-3 py-1 text-amber-200">확인 대기</span>
              </div>
              <div className="flex items-center justify-between">
                <span>최민호</span>
                <span className="rounded-full bg-slate-700/60 px-3 py-1 text-slate-200">앱 미설치</span>
              </div>
            </div>
          </article>

          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <h3 className="text-lg font-semibold text-white">공유 예약 알림 스케줄</h3>
            <p className="mt-2 text-xs text-slate-400">동행자 전체에게 단계별 알림을 보냅니다.</p>
            <ul className="mt-4 space-y-3 text-xs text-slate-300">
              <li className="rounded-2xl bg-white/[0.03] p-3">
                <p className="font-semibold text-white">참여 확정</p>
                <p className="mt-1 text-slate-400">카카오 공유 링크 & 리워드 안내</p>
              </li>
              <li className="rounded-2xl bg-white/[0.03] p-3">
                <p className="font-semibold text-white">방문 하루 전</p>
                <p className="mt-1 text-slate-400">좌석 정보와 만나는 장소 안내</p>
              </li>
              <li className="rounded-2xl bg-white/[0.03] p-3">
                <p className="font-semibold text-white">방문 직전</p>
                <p className="mt-1 text-slate-400">체크인 링크와 추후 보상 안내</p>
              </li>
            </ul>
          </article>
        </div>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="공유 예약 초대"
          className="pointer-events-none absolute -bottom-6 right-6 w-[320px] rounded-[24px] border border-white/10 bg-slate-950/95 p-5 text-sm text-slate-200 shadow-2xl shadow-purple-500/30"
        >
          <p className="text-xs font-semibold text-accent">초대장 미리보기</p>
          <p className="mt-2 text-sm text-white">“올사람 가든 성수 · 오늘 19:30 · 3명 참여”</p>
          <div className="mt-3 space-y-2 rounded-2xl bg-white/[0.04] p-3 text-xs text-slate-300">
            <p>· 링크를 통해 바로 동행 확정</p>
            <p>· 노쇼 시 대기 고객 자동 연결</p>
            <p>· 리워드 적립은 참여자별 자동 분배</p>
          </div>
          <div className="mt-3 flex gap-2 text-xs">
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 font-semibold text-white transition hover:bg-white/15"
            >
              링크 복사
            </button>
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl bg-emerald-500 px-3 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400"
            >
              바로 공유
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
