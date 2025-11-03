const hotTopics = [
  { title: '노쇼 없는 운영 루틴 공유해요', category: '운영 노하우', reactions: 54 },
  { title: '제로 디파짓 도입 후 매출 변화', category: '데이터 리포트', reactions: 37 },
  { title: 'AI 음성 예약 스크립트 예시', category: '템플릿', reactions: 28 },
]

const mentorList = [
  { name: '정나래 사장님', store: '성수 더브릿지', focus: '리워드 전략', status: '온라인' },
  { name: '권민석 셰프', store: '부산 파도식탁', focus: '예약 오퍼레이션', status: '오늘 상담' },
]

const boardFilters = ['전체', '운영 노하우', 'AI 활용', '메뉴 개발', '리워드', '지역 네트워크']

export function CommunityBoard() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">사장님 커뮤니티</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">함께 만드는 상생 네트워크</h2>
        </header>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-semibold text-white">오늘의 질문</p>
          <p className="mt-2 text-slate-300">“주말 공유 예약을 어떻게 관리하세요?”</p>
          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
          >
            답변 작성하기
          </button>
        </div>
        <section className="space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">이번 주 인기글</h3>
          <ul className="space-y-2">
            {hotTopics.map((topic) => (
              <li key={topic.title} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                <p className="text-xs text-slate-500">{topic.category}</p>
                <p className="mt-1 text-sm font-semibold text-white">{topic.title}</p>
                <p className="mt-2 text-xs text-slate-400">공감 {topic.reactions}명</p>
              </li>
            ))}
          </ul>
        </section>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">실시간 소통 채널</p>
              <h1 className="mt-2 text-3xl font-semibold">오늘 178명의 사장님이 노하우를 나누고 있어요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>새 글</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">12건</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            AI가 주제별로 글을 분류하고 번역까지 도와드려요. 비슷한 고민을 가진 사장님과 바로 연결됩니다.
          </p>
        </header>

        <nav className="flex flex-wrap gap-2">
          {boardFilters.map((filter, index) => (
            <button
              key={filter}
              type="button"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                index === 0
                  ? 'bg-brand-gradient text-white shadow-subtle'
                  : 'border border-white/10 bg-white/[0.02] text-white/80 hover:bg-white/[0.08]'
              }`}
            >
              {filter}
            </button>
          ))}
        </nav>

        <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <section className="space-y-4 rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            {[1, 2, 3].map((index) => (
              <article key={index} className="space-y-3 rounded-2xl bg-white/[0.02] p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-semibold text-white">공유 예약 동행자 확인 팁</p>
                    <p className="text-xs text-slate-400">홍대 올사람 라운지 · 2시간 전</p>
                  </div>
                  <button type="button" className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    저장
                  </button>
                </div>
                <p className="text-sm leading-6 text-slate-300">
                  공유 예약으로 동행자까지 확인하도록 했더니 노쇼가 절반으로 줄었어요. AI 음성 안내에서 “동행자 체크”를 먼저 요청하면 효과가 좋습니다.
                </p>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                  <span>#공유예약</span>
                  <span>#AI음성</span>
                  <span>#노쇼예방</span>
                  <span>공감 24</span>
                </div>
              </article>
            ))}
          </section>

          <aside className="space-y-4">
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">멘토 매칭</h3>
              <p className="mt-2 text-sm text-slate-400">노하우를 나눠주는 지역 사장님과 연결돼요.</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-200">
                {mentorList.map((mentor) => (
                  <li key={mentor.name} className="rounded-2xl bg-white/[0.02] p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-white">{mentor.name}</p>
                        <p className="text-xs text-slate-400">{mentor.store}</p>
                      </div>
                      <span className="text-xs text-emerald-300">{mentor.status}</span>
                    </div>
                    <p className="mt-2 text-xs text-slate-400">전문 분야 · {mentor.focus}</p>
                    <button
                      type="button"
                      className="mt-4 w-full rounded-2xl bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
                    >
                      상담 예약
                    </button>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">지역 이벤트</h3>
              <p className="mt-2 text-slate-300">이번 달 합동 프로모션에 참여해 보세요.</p>
              <div className="mt-4 space-y-2 rounded-2xl bg-white/[0.04] p-4 text-xs text-slate-200">
                <p>· 성수 골목상권 야간 운영 프로젝트</p>
                <p>· 부산 공유 예약 체험 주간</p>
                <p>· 제주 올사람 팝업 스토어</p>
              </div>
              <button
                type="button"
                className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                참여 신청
              </button>
            </article>
          </aside>
        </div>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="라이브 챗"
          className="pointer-events-none absolute -bottom-6 right-6 w-[320px] rounded-[24px] border border-white/10 bg-slate-950/95 p-5 text-sm text-slate-200 shadow-2xl shadow-purple-500/30"
        >
          <p className="text-xs font-semibold text-accent">라이브 챗</p>
          <p className="mt-2 text-sm text-white">“AI 노쇼 탐지 알림을 어떤 톤으로 보내시나요?”</p>
          <div className="mt-3 space-y-2 rounded-2xl bg-white/[0.04] p-3 text-xs text-slate-300">
            <p>· 차분하고 친근한 톤이 반응률이 좋아요.</p>
            <p>· 동행자 이름까지 넣으면 확정률 1.5배.</p>
          </div>
          <div className="mt-3 flex gap-2 text-xs">
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 font-semibold text-white transition hover:bg-white/15"
            >
              나도 답변
            </button>
            <button
              type="button"
              className="pointer-events-auto flex-1 rounded-2xl bg-emerald-500 px-3 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400"
            >
              템플릿 저장
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
