const uploadSteps = [
  { title: '메뉴판 촬영', subtitle: '스캔 가이드 확인', status: '완료' },
  { title: 'OCR 인식', subtitle: 'AI 분석 중', status: '진행' },
  { title: '항목 정리', subtitle: '이중 항목 병합', status: '대기' },
  { title: '가격 검토', subtitle: '평균가 비교', status: '대기' },
]

const extractedMenus = [
  { name: '시그니처 모둠 한상', price: '₩28,000', tags: ['인기', '노쇼 알림'], status: '완성' },
  { name: '올사람 오믈렛 정식', price: '₩16,500', tags: ['점심 추천'], status: '검토 필요' },
  { name: '계절 초록 샐러드', price: '₩12,000', tags: ['채식 가능'], status: '완성' },
  { name: '보랏빛 유자에이드', price: '₩7,500', tags: ['신메뉴'], status: '검토 필요' },
]

const highlightedText = [
  '신규 출시',
  '예약 필수',
  '테이크아웃 가능',
  '베스트 메뉴',
  '인기 사이드',
  '디저트 추천',
]

const statusTone: Record<string, string> = {
  완료: 'bg-emerald-500/20 text-emerald-300',
  진행: 'bg-amber-500/20 text-amber-200',
  대기: 'bg-slate-700/60 text-slate-200',
}

const menuStatusTone: Record<string, string> = {
  완성: 'text-emerald-300',
  '검토 필요': 'text-amber-300',
}

export function MenuOCR() {
  return (
    <div className="relative grid gap-8 rounded-[32px] bg-slate-900/70 p-8 shadow-subtle backdrop-blur-xl lg:grid-cols-[300px_1fr]">
      <aside className="space-y-6 rounded-3xl border border-white/5 bg-slate-950/50 p-6">
        <header>
          <p className="text-sm text-slate-400">메뉴 OCR 스튜디오</p>
          <h2 className="mt-1 text-2xl font-semibold text-white">사진 한 장으로 바로 등록</h2>
        </header>
        <ul className="space-y-3 text-sm">
          {uploadSteps.map((step) => (
            <li key={step.title} className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
              <div className="flex items-center justify-between">
                <p className="font-semibold text-white">{step.title}</p>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusTone[step.status]}`}>
                  {step.status}
                </span>
              </div>
              <p className="mt-1 text-xs text-slate-400">{step.subtitle}</p>
            </li>
          ))}
        </ul>
        <div className="rounded-3xl bg-card-gradient p-5 text-sm text-slate-200">
          <p className="font-medium text-white">촬영 팁</p>
          <p className="mt-2 text-slate-300">자연광에서 촬영하면 인식 정확도가 18% 향상돼요.</p>
          <button
            type="button"
            className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
          >
            가이드 다운로드
          </button>
        </div>
      </aside>

      <section className="relative flex flex-col gap-7">
        <header className="rounded-[28px] border border-white/10 bg-brand-gradient px-7 py-8 text-white shadow-subtle">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/80">자동 인식 결과</p>
              <h1 className="mt-2 text-3xl font-semibold">올사람 메뉴판 v3 스캔 완료</h1>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-white/15 px-5 py-2 text-xs font-semibold">
              <span>평균 정확도</span>
              <span className="rounded-full bg-white px-3 py-1 text-slate-900">94%</span>
            </div>
          </div>
          <p className="mt-5 max-w-3xl text-sm text-white/80">
            텍스트, 가격, 태그까지 한 번에 정리했어요. 검토가 필요한 항목은 노란색으로 표시되어 있어요.
          </p>
        </header>

        <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
            <header className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">인식된 메뉴</h3>
              <div className="flex gap-2 text-xs">
                <button type="button" className="rounded-full bg-white/10 px-3 py-1 text-white/80">
                  새로 스캔
                </button>
                <button type="button" className="rounded-full bg-white/10 px-3 py-1 text-white/80">
                  엑셀 업로드
                </button>
              </div>
            </header>
            <ul className="mt-5 space-y-3 text-sm">
              {extractedMenus.map((menu) => (
                <li
                  key={menu.name}
                  className="flex flex-col gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div>
                    <p className="font-semibold text-white">{menu.name}</p>
                    <p className="text-xs text-slate-400">{menu.price}</p>
                    <div className="mt-2 flex flex-wrap gap-2 text-xs">
                      {menu.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/10 px-3 py-1 text-white/80">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`text-xs font-semibold ${menuStatusTone[menu.status]}`}>{menu.status}</span>
                    <button type="button" className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
                      세부 수정
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <aside className="space-y-4">
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">OCR 하이라이트</h3>
              <p className="mt-2 text-slate-400">AI가 강조가 필요한 문장을 자동으로 추출했어요.</p>
              <ul className="mt-4 grid gap-2 text-xs">
                {highlightedText.map((text) => (
                  <li key={text} className="rounded-2xl bg-white/[0.05] px-3 py-2 text-white/80">
                    {text}
                  </li>
                ))}
              </ul>
            </article>
            <article className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 text-sm text-slate-200 shadow-subtle">
              <h3 className="text-lg font-semibold text-white">알고리즘 메모</h3>
              <p className="mt-3 leading-6 text-slate-300">
                사장님 매장의 인기 메뉴는 사진 기반으로도 잘 인식되고 있어요. 수동 입력 대신 OCR을 계속 활용해 보세요.
              </p>
              <button
                type="button"
                className="mt-4 inline-flex items-center justify-center rounded-2xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15"
              >
                업로드 기록 보기
              </button>
            </article>
          </aside>
        </div>

        <section className="rounded-[24px] border border-white/5 bg-slate-950/60 p-6 shadow-subtle">
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">자동 영양 정보 추천</h3>
              <p className="text-sm text-slate-400">키워드 기반으로 고객에게 필요한 정보를 자동 표시합니다.</p>
            </div>
            <button type="button" className="rounded-full bg-white/10 px-4 py-2 text-xs font-semibold text-white">
              문구 커스터마이즈
            </button>
          </header>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {['칼로리', '알레르기', '원산지'].map((chip) => (
              <div key={chip} className="rounded-3xl border border-white/[0.08] bg-white/[0.02] p-4 text-sm text-slate-200">
                <h4 className="text-base font-semibold text-white">{chip} 안내</h4>
                <p className="mt-2 text-xs text-slate-400">AI가 자동으로 텍스트를 생성하고 업데이트해요.</p>
              </div>
            ))}
          </div>
        </section>

        <div
          role="dialog"
          aria-modal="false"
          aria-label="메뉴 상세 편집"
          className="pointer-events-none absolute -bottom-6 right-6 w-[360px] rounded-[28px] border border-white/10 bg-slate-950/95 p-6 text-sm text-slate-200 shadow-2xl shadow-emerald-500/30"
        >
          <p className="text-xs font-semibold text-accent">실시간 편집</p>
          <h4 className="mt-2 text-xl font-semibold text-white">“올사람 오믈렛 정식”</h4>
          <div className="mt-4 space-y-3">
            <label className="block">
              <span className="text-xs text-slate-400">메뉴 소개 문구</span>
              <textarea
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 p-3 text-xs text-white placeholder:text-white/40"
                placeholder="메뉴에 대한 설명을 입력하세요."
                rows={3}
              />
            </label>
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">태그</span>
              <div className="flex gap-2 text-xs">
                <span className="rounded-full bg-white/10 px-3 py-1 text-white/80">점심</span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-white/80">베지</span>
              </div>
            </div>
            <div className="flex gap-2 text-xs">
              <button
                type="button"
                className="pointer-events-auto flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-2 font-semibold text-white transition hover:bg-white/15"
              >
                임시 저장
              </button>
              <button
                type="button"
                className="pointer-events-auto flex-1 rounded-2xl bg-emerald-500 px-4 py-2 font-semibold text-slate-900 transition hover:bg-emerald-400"
              >
                승인 완료
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
