const tierData = [
  { tier: 'WELCOME', benefit: '가입 즉시 웰컴 드링크', progress: '85%' },
  { tier: 'FRIEND', benefit: '3회 방문 시 디저트 무료', progress: '62%' },
  { tier: 'FAMILY', benefit: '10회 방문 시 15% 할인', progress: '34%' },
]

const rewardCampaigns = [
  { name: '주말 단골 케어', detail: '토·일 방문 고객에게 1,500P 추가 적립', status: '진행 중' },
  { name: '점심 피크 리워드', detail: '12~13시 방문 예약 시 음료 업그레이드', status: '예약 중' },
  { name: '노쇼 예방 미션', detail: '사전 확인 완료 고객 100P 지급', status: '완료' },
]

const communityHighlights = [
  { title: '이번 주 인기 혜택', value: '리워드 교환율 42%', description: '미식 커뮤니티에서 37명이 추천했어요.' },
  { title: '예약률 영향도', value: '+18%', description: '혜택 공지가 예약 전환율을 끌어올렸어요.' },
]

const statusColor: Record<string, string> = {
  '진행 중': 'bg-emerald-500/20 text-emerald-300',
  '예약 중': 'bg-sky-500/20 text-sky-300',
  완료: 'bg-slate-700/60 text-slate-200',
}

export function RewardManagement() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[280px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">리워드 컨트롤 센터</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">고객 행동을 움직이는 혜택 설계</h2>
        </header>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-semibold text-white">AI 추천</p>
          <p className="mt-2 text-slate-300">금요일 오후 5시에 리워드 알림을 발송하면 예약률이 12% 올라갑니다.</p>
        </div>
        <nav className="space-y-2 text-sm">
          {['혜택 설계', '등급 관리', '포인트 정책', '정산 리포트'].map((item, index) => (
            <button
              key={item}
              type="button"
              className={`flex w-full items-center justify-between rounded-2xl px-4 py-3 font-medium transition ${
                index === 0 ? 'bg-brand-gradient text-white shadow-subtle' : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
              }`}
            >
              <span>{item}</span>
              {index === 0 && <span className="text-xs text-white/80">추천</span>}
            </button>
          ))}
        </nav>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">리워드 성과 리포트</p>
              <h1 className="mt-2 text-3xl font-semibold">단골 전환율이 지난달 대비 24% 상승했어요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>활성 캠페인</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">4개</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            노쇼 예방 리워드가 핵심 지표를 끌어올리고 있어요. 고객을 설득하는 문장을 자동 추천해 드립니다.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">멤버십 등급 요약</h3>
                <p className="mt-1 text-sm text-slate-400">가장 많이 사용하는 혜택과 달성률을 모아봤어요.</p>
              </div>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                등급 편집
              </button>
            </header>
            <div className="mt-6 space-y-4">
              {tierData.map((tier) => (
                <div key={tier.tier} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-slate-400">{tier.tier}</p>
                      <p className="text-lg font-semibold text-white">{tier.benefit}</p>
                    </div>
                    <span className="text-xs text-slate-400">달성률 {tier.progress}</span>
                  </div>
                  <div className="mt-3 h-2 rounded-full bg-white/[0.08]">
                    <div className="h-full rounded-full bg-brand-gradient" style={{ width: tier.progress }} />
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">커뮤니티 반응</h3>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                게시물 보기
              </button>
            </header>
            <div className="mt-5 space-y-4">
              {communityHighlights.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/[0.02] p-4">
                  <p className="text-sm text-slate-300">{item.title}</p>
                  <p className="mt-2 text-2xl font-semibold text-white">{item.value}</p>
                  <p className="mt-2 text-xs text-slate-400">{item.description}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <section className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">캠페인 플래너</h3>
              <p className="text-sm text-slate-400">고객 시나리오에 따라 자동으로 혜택이 발송되어요.</p>
            </div>
            <button type="button" className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
              새 캠페인 만들기
            </button>
          </header>
          <div className="mt-5 space-y-3 text-sm text-slate-200">
            {rewardCampaigns.map((campaign) => (
              <div
                key={campaign.name}
                className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <p className="text-sm font-semibold text-white">{campaign.name}</p>
                  <p className="text-xs text-slate-400">{campaign.detail}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusColor[campaign.status]}`}>
                    {campaign.status}
                  </span>
                  <button type="button" className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                    설정 보기
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">포인트 흐름</h3>
                <p className="mt-1 text-sm text-slate-400">일별 발급 / 사용량을 시각화했어요.</p>
              </div>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                그래프 열기
              </button>
            </header>
            <div className="mt-6 grid gap-3 text-xs text-slate-300">
              {['월', '화', '수', '목', '금', '토', '일'].map((day) => (
                <div key={day} className="flex items-center gap-3">
                  <span className="w-6 text-slate-500">{day}</span>
                  <div className="flex-1 rounded-full bg-white/[0.06]">
                    <div className="h-2 rounded-full bg-brand-gradient" style={{ width: `${Math.floor(Math.random() * 60) + 40}%` }} />
                  </div>
                  <span className="w-12 text-right text-slate-500">{Math.floor(Math.random() * 900 + 200)}P</span>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">고객 세그먼트</h3>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                세부 조건
              </button>
            </header>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              <li className="flex items-center justify-between rounded-2xl bg-white/[0.02] px-4 py-3">
                <span>노쇼 경험 고객</span>
                <span className="text-xs text-emerald-300">리워드로 복귀 57%</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-white/[0.02] px-4 py-3">
                <span>공유 예약 이용자</span>
                <span className="text-xs text-emerald-300">2인 이상 재방문 74%</span>
              </li>
              <li className="flex items-center justify-between rounded-2xl bg-white/[0.02] px-4 py-3">
                <span>AI 음성 예약 고객</span>
                <span className="text-xs text-emerald-300">스마트 리마인드 반응률 68%</span>
              </li>
            </ul>
          </article>
        </section>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="리워드 미리보기"
          className="pointer-events-none absolute -bottom-6 right-6 w-[360px] rounded-[28px] border border-white/10 bg-slate-950/95 p-6 text-sm text-slate-200 shadow-2xl shadow-purple-500/30"
        >
          <p className="text-xs font-semibold text-accent">고객 미리보기</p>
          <h4 className="mt-2 text-xl font-semibold text-white">“올사람 FAMILY 혜택 안내”</h4>
          <p className="mt-3 leading-6 text-slate-300">
            예약 후 1시간 전에 알림이 도착해요. “오늘 방문해 주시면 포인트 1,000P를 추가로 드릴게요.”
          </p>
          <div className="mt-4 space-y-2 rounded-2xl bg-white/[0.04] p-4">
            <p>· 공유 예약 시 동행자도 포인트 적립</p>
            <p>· 노쇼 없이 3회 방문 시 VIP 승급</p>
            <p>· 커뮤니티 후기 작성 시 500P 추가</p>
          </div>
        </div>
      </section>
    </div>
  )
}
