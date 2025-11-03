const conversationLogs = [
  { speaker: 'AI', message: '안녕하세요, 올사람 예약 도우미예요. 어떤 매장을 도와드릴까요?', time: '00:02' },
  { speaker: '고객', message: '성수 올사람 가든 오늘 저녁 7시에 3명 예약할 수 있을까요?', time: '00:06' },
  { speaker: 'AI', message: '확인 중입니다. 잠시만 기다려 주세요.', time: '00:08' },
  { speaker: 'AI', message: '7시 20분 좌석이 가능해요. 변경해 드릴까요?', time: '00:11' },
]

const quickActions = ['예약 확정', '시간 추천', '동행자 확인', '리워드 안내', '노쇼 이력 확인']

export function VoiceReservation() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[260px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">AI 음성 예약</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">자연스럽게 예약을 이어주는 음성 파트너</h2>
        </header>
        <section className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-semibold text-white">통화 요약</p>
          <p className="mt-2 text-slate-300">고객은 단골, 방문 시간은 19:20 추천, 공유 예약으로 진행 예정이에요.</p>
        </section>
        <section className="space-y-3 text-sm">
          <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-500">빠른 액션</h3>
          <div className="flex flex-wrap gap-2">
            {quickActions.map((action) => (
              <button
                key={action}
                type="button"
                className="rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 text-xs font-semibold text-white/80 transition hover:bg-white/[0.08]"
              >
                {action}
              </button>
            ))}
          </div>
        </section>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">실시간 음성 인터페이스</p>
              <h1 className="mt-2 text-3xl font-semibold">세련된 목소리로 예약을 마무리해요.</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>자연스러움 점수</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">98</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            음성 톤, 억양, 응답 속도를 매장 분위기에 맞춰 자동으로 조정했어요. 대기 시간 동안 고객에게 메뉴 추천도 이어집니다.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">대화 스크립트</h3>
              <button type="button" className="text-xs text-white/80">
                스크립트 수정
              </button>
            </header>
            <ul className="mt-5 space-y-3 text-sm text-slate-200">
              {conversationLogs.map((log, index) => (
                <li key={index} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-semibold ${log.speaker === 'AI' ? 'text-emerald-300' : 'text-slate-300'}`}>
                      {log.speaker}
                    </span>
                    <span className="text-xs text-slate-500">{log.time}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-slate-200">{log.message}</p>
                </li>
              ))}
            </ul>
          </article>

          <aside className="space-y-4">
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">예약 안정성</h3>
              <p className="mt-2 text-slate-300">AI가 고객 음성을 인식하고 노쇼 위험도를 즉시 계산해요.</p>
              <div className="mt-4 space-y-3 rounded-2xl bg-white/[0.03] p-4 text-xs">
                <p>· 노쇼 가능성 6% (지난달 12%)</p>
                <p>· 동행자 추가 검증 필요</p>
                <p>· 리워드 쿠폰 자동 발송 예정</p>
              </div>
            </article>
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">음성 톤 미세 조정</h3>
              <p className="mt-2 text-slate-300">사장님 매장 분위기에 맞는 음성 톤을 선택하세요.</p>
              <div className="mt-4 grid gap-2 text-xs">
                {['차분한 프리미엄', '활기찬 캐주얼', '친근한 단골 전용'].map((tone, index) => (
                  <button
                    key={tone}
                    type="button"
                    className={`rounded-2xl border px-4 py-3 text-left transition ${
                      index === 0
                        ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100'
                        : 'border-white/10 bg-white/[0.02] text-white/80 hover:bg-white/[0.08]'
                    }`}
                  >
                    {tone}
                  </button>
                ))}
              </div>
            </article>
          </aside>
        </div>

        <section className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">스마트 리마인드 스케줄</h3>
              <p className="text-sm text-slate-400">음성 통화 후 고객에게 전송될 안내를 확인하세요.</p>
            </div>
            <button type="button" className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
              메시지 편집
            </button>
          </header>
          <div className="mt-5 grid gap-4 text-xs text-slate-200 md:grid-cols-3">
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-slate-400">방금</p>
              <p className="mt-2 text-sm font-semibold text-white">예약 요약 문자 발송</p>
              <p className="mt-2 leading-5 text-slate-300">방문 시간, 인원, 위치 정보, AI 추천 메뉴 안내.</p>
            </div>
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-slate-400">방문 3시간 전</p>
              <p className="mt-2 text-sm font-semibold text-white">안심 리마인드</p>
              <p className="mt-2 leading-5 text-slate-300">동행자 확인 링크와 교통 안내를 함께 전송.</p>
            </div>
            <div className="rounded-3xl border border-white/[0.07] bg-white/[0.02] p-4">
              <p className="text-slate-400">방문 30분 전</p>
              <p className="mt-2 text-sm font-semibold text-white">체크인 버튼 푸시</p>
              <p className="mt-2 leading-5 text-slate-300">노쇼 확률을 낮추는 최종 확인 알림.</p>
            </div>
          </div>
        </section>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="AI 음성 미리듣기"
          className="pointer-events-none absolute -bottom-6 right-6 w-[320px] rounded-[24px] border border-white/10 bg-slate-950/95 p-5 text-sm text-slate-200 shadow-2xl shadow-purple-500/30"
        >
          <p className="text-xs font-semibold text-accent">미리듣기</p>
          <p className="mt-2 text-sm text-white">“안녕하세요, 올사람 가든 성수입니다. 예약을 도와드릴게요.”</p>
          <div className="mt-3 flex items-center gap-3">
            <div className="h-12 flex-1 rounded-2xl bg-white/[0.07]" />
            <button
              type="button"
              className="pointer-events-auto rounded-full bg-emerald-500 px-3 py-2 text-xs font-semibold text-slate-900 transition hover:bg-emerald-400"
            >
              재생
            </button>
          </div>
          <p className="mt-3 text-xs text-slate-400">감정 변화 · 문장 길이 · 속도를 AI가 자동으로 조절해요.</p>
        </div>
      </section>
    </div>
  )
}
