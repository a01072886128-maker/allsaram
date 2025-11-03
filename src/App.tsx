import { type ReactNode } from 'react'
import { OwnerDashboard } from './pages/OwnerDashboard'
import { ReservationSettings } from './pages/ReservationSettings'
import { MenuOCR } from './pages/MenuOCR'
import { RewardManagement } from './pages/RewardManagement'
import { CommunityBoard } from './pages/CommunityBoard'
import { RestaurantFinder } from './pages/RestaurantFinder'
import { VoiceReservation } from './pages/VoiceReservation'
import { SharedReservation } from './pages/SharedReservation'

type PagePreview = {
  title: string
  description: string
  element: ReactNode
}

const ownerPages: PagePreview[] = [
  { title: '사장님 대시보드', description: 'AI 노쇼 탐지와 오늘의 운영 상황을 한눈에 관리합니다.', element: <OwnerDashboard /> },
  { title: '제로 디파짓 예약 설정', description: '노쇼 걱정 없는 정책을 단계별로 설계해 보세요.', element: <ReservationSettings /> },
  { title: '메뉴 OCR 등록', description: '사진 한 장으로 메뉴를 인식하고 자동으로 정리합니다.', element: <MenuOCR /> },
  { title: '리워드 관리', description: '단골 고객을 위한 혜택과 포인트를 설계합니다.', element: <RewardManagement /> },
  { title: '커뮤니티 보드', description: '다른 사장님들과 노하우를 나누고 협업을 진행하세요.', element: <CommunityBoard /> },
]

const customerPages: PagePreview[] = [
  { title: '위치 기반 맛집 찾기', description: '신뢰도 높은 매장을 AI가 실시간 추천해요.', element: <RestaurantFinder /> },
  { title: 'AI 음성 예약', description: '자연스러운 음성 안내로 빠르게 예약할 수 있어요.', element: <VoiceReservation /> },
  { title: '공유 예약', description: '동행자와 예약을 공유하고 함께 체크인해요.', element: <SharedReservation /> },
]

export default function App() {
  return (
    <div className="relative min-h-screen bg-slate-950">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top,_rgba(94,75,122,0.35),_rgba(15,23,42,0.9))]" />
      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-16 px-4 py-12 md:px-10">
        <header className="flex flex-col gap-6 text-white">
          <div className="inline-flex max-w-max rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
            올사람 · 모두가 오는 공간을 만드는 예약 플랫폼
          </div>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">
            노쇼 없이, 더 편리하게.<br className="hidden md:block" /> 올사람과 함께 예약 경험을 다시 디자인하세요.
          </h1>
          <p className="max-w-3xl text-sm text-slate-300 md:text-base">
            사장님에게는 안정적인 운영과 매출을, 고객에게는 부담 없는 예약 경험을 제공합니다. 아래 컴포넌트들은 실제 서비스 화면 구조를 React와 Tailwind로 구현한 예시예요.
          </p>
        </header>

        <main className="flex flex-col gap-16">
          <section className="flex flex-col gap-6">
            <header className="flex flex-col gap-2 text-white">
              <h2 className="text-2xl font-semibold md:text-3xl">사장님을 위한 화면</h2>
              <p className="text-sm text-slate-300 md:text-base">
                노쇼 예방부터 리워드 운영, 커뮤니티 소통까지 모두 한 곳에서 관리할 수 있어요.
              </p>
            </header>
            <div className="flex flex-col gap-14">
              {ownerPages.map((page) => (
                <article key={page.title} className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200/80">올사람 오너</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{page.title}</h3>
                    <p className="mt-1 text-sm text-slate-300">{page.description}</p>
                  </div>
                  {page.element}
                </article>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-6">
            <header className="flex flex-col gap-2 text-white">
              <h2 className="text-2xl font-semibold md:text-3xl">고객을 위한 화면</h2>
              <p className="text-sm text-slate-300 md:text-base">
                주변 매장을 탐색하고, 음성으로 예약하고, 동행자와 함께 공유 예약을 만들어 보세요.
              </p>
            </header>
            <div className="flex flex-col gap-14">
              {customerPages.map((page) => (
                <article key={page.title} className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-purple-200/80">올사람 고객</p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">{page.title}</h3>
                    <p className="mt-1 text-sm text-slate-300">{page.description}</p>
                  </div>
                  {page.element}
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>
    </div>
  )
}
