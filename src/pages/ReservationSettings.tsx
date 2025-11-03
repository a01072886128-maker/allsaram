const settingSections = [
  { title: '예약 기본 정책', items: ['운영 시간', '좌석 유형', '최대 인원', '예약 간격'] },
  { title: '노쇼 예방', items: ['AI 노쇼 필터', '안심 알림', '보증 옵션', '진입 질문'] },
  { title: '채널 연동', items: ['전화 예약', '홈페이지', '네이버 예약', '카카오 채널'] },
]

const zeroDepositOptions = [
  { title: '유연 결제', description: '노쇼 확률이 낮은 고객에게 선결제 없이 예약을 열어두세요.' },
  { title: '조건부 보증', description: 'AI가 위험을 감지하면 자동으로 보증 프로세스를 요청해요.' },
  { title: '공유 예약', description: '동행자가 참여하면 예약 신뢰도가 35% 올라갑니다.' },
]

const policyList = [
  { label: '예약 마감 시간', value: '방문 2시간 전' },
  { label: '도착 유예 시간', value: '10분' },
  { label: '입장 순서', value: '선착순 + AI 우선순위' },
  { label: '대기 고객 알림', value: '예약 취소 즉시 자동 발송' },
]

export function ReservationSettings() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[300px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">예약 정책 매니저</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">노쇼 없는 예약 구조 만들기</h2>
        </header>
        <div className="space-y-5 text-sm">
          {settingSections.map((section) => (
            <div key={section.title} className="rounded-2xl bg-white/[0.02] p-4">
              <h3 className="text-sm font-semibold text-white">{section.title}</h3>
              <ul className="mt-3 space-y-2 text-slate-300">
                {section.items.map((item) => (
                  <li key={item} className="flex items-center justify-between">
                    <span>{item}</span>
                    <button type="button" className="rounded-full bg-white/5 px-3 py-1 text-xs text-white/80">
                      수정
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <button
          type="button"
          className="flex w-full items-center justify-center rounded-2xl bg-brand-gradient px-4 py-3 text-sm font-semibold text-white shadow-subtle transition hover:scale-[1.01]"
        >
          AI 추천 정책 적용하기
        </button>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm text-white/80">제로 디파짓 예약 정책</p>
              <h1 className="mt-2 text-3xl font-semibold">안심 예약을 위한 AI 보증 레이어</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>예상 노쇼 감소</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">-63%</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            고객에게는 부담을 줄이면서, 위험이 감지될 때만 최소 보증 단계를 거치도록 설계했어요.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {zeroDepositOptions.map((option) => (
            <article
              key={option.title}
              className="rounded-[24px] border border-white/5 bg-slate-950/60 p-5 shadow-subtle transition hover:border-white/10"
            >
              <h3 className="text-lg font-semibold text-white">{option.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-300">{option.description}</p>
              <button
                type="button"
                className="mt-5 text-sm font-semibold text-emerald-200 hover:text-emerald-100"
              >
                상세 설정
              </button>
            </article>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-start justify-between">
              <div>
                <h3 className="text-lg font-semibold text-white">예약 정책 요약</h3>
                <p className="mt-1 text-sm text-slate-400">고객에게 안내되는 현재 정책을 미리 확인하세요.</p>
              </div>
              <button type="button" className="text-xs text-slate-400 hover:text-white">
                안내문 보기
              </button>
            </header>
            <dl className="mt-6 grid gap-4 text-sm text-slate-200">
              {policyList.map((policy) => (
                <div key={policy.label} className="flex items-center justify-between rounded-2xl bg-white/[0.02] px-4 py-3">
                  <dt className="text-slate-400">{policy.label}</dt>
                  <dd className="font-semibold text-white">{policy.value}</dd>
                </div>
              ))}
            </dl>
          </article>

          <article className="rounded-[24px] border border-emerald-400/20 bg-emerald-400/10 p-6 text-sm text-emerald-50 shadow-subtle">
            <h3 className="text-lg font-semibold text-white">빠른 자동화</h3>
            <p className="mt-2 leading-6 text-emerald-100">
              예약이 급증하는 시간대에는 AI가 자동으로 보증 단계를 추가하고, 위험 시간이 지나면 다시 원래 정책으로 되돌립니다.
            </p>
            <ul className="mt-5 space-y-3 text-emerald-100/90">
              <li>· 19시 이후 신규 고객 → 신분증 인증</li>
              <li>· 4인 이상 단체 → 카드 보증 안내</li>
              <li>· 재방문 고객 → 전액 제로 디파짓 유지</li>
            </ul>
            <button
              type="button"
              className="mt-6 inline-flex items-center justify-center rounded-2xl bg-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/30"
            >
              자동화 조건 수정
            </button>
          </article>
        </div>

        <section className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">예약 승인 플로우</h3>
              <p className="text-sm text-slate-400">AI 단계가 포함된 고객 여정을 한눈에 살펴보세요.</p>
            </div>
            <button type="button" className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
              플로우 편집하기
            </button>
          </header>
          <div className="mt-6 grid gap-4 md:grid-cols-4">
            {['예약 요청', 'AI 위험 진단', '안심 알림', '확정 / 대기'].map((stage, index) => (
              <div key={stage} className="relative rounded-3xl border border-white/5 bg-white/[0.02] p-4 text-center text-sm text-slate-200">
                <span className="absolute -top-4 left-1/2 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-brand-gradient text-xs font-semibold text-white shadow-subtle">
                  {index + 1}
                </span>
                <p className="mt-2 font-semibold text-white">{stage}</p>
                <p className="mt-2 text-xs leading-5 text-slate-400">
                  {index === 1 ? '과거 데이터 + 동행 정보로 위험도를 계산해요.' : index === 2 ? 'SMS · 카카오 · 앱 알림으로 3단계 리마인드를 보냅니다.' : index === 3 ? '조건에 따라 확정 또는 대기 고객에게 순차 안내해요.' : '고객이 원하는 시간과 정보를 입력해요.'}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div
          role="dialog"
          aria-modal="true"
          aria-label="정책 미리보기"
          className="pointer-events-none absolute -bottom-6 right-6 w-[360px] rounded-[28px] border border-white/10 bg-slate-950/95 p-6 text-sm text-slate-200 shadow-2xl shadow-purple-500/30"
        >
          <p className="text-xs font-semibold text-accent">미리보기</p>
          <h4 className="mt-2 text-xl font-semibold text-white">고객에게는 이렇게 안내돼요</h4>
          <p className="mt-3 leading-6 text-slate-300">
            “올사람은 노쇼가 없는 공간을 만들고 있어요. 예약 확정 후 1시간 내 AI 안심 메시지를 확인해 주세요.”
          </p>
          <div className="mt-4 space-y-2 rounded-2xl bg-white/[0.04] p-4">
            <p>· 방문 2시간 전까지 언제든 무료 취소</p>
            <p>· 고위험 예약 시 간편 인증 요청</p>
            <p>· 공유 예약 시 동행자에게 자동 안내</p>
          </div>
        </div>
      </section>
    </div>
  )
}
