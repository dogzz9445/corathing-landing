# CORATHING (`corathing.com`)

**Next.js (App Router) + TypeScript + Tailwind CSS v4** 기반으로 새로 구축한 **Cyberpunk Neon Bento Grid** 스타터입니다.

## 주요 특징

- **Zero External CMS**: Cosmic CMS, Stripe 및 외부 시크릿 키가 전혀 필요 없습니다. Vercel에 연결해 두었다면 `git push`만으로 즉시 배포됩니다.
- **C# 개발자 친화적 구조**: 모든 페이지 텍스트, 프로젝트 목록, 기술 스택, 노트, 연락처 링크가 강타입 설정 파일 [`src/data/site.ts`](src/data/site.ts) 한 곳에 모여 있습니다.
- **Cyberpunk AI Studio Neon 테마**: 딥 다크 배경(`#06060a`) 위에 Amber, Neon Yellow, Neon Orange, Neon Purple 포인트와 마우스 추적 Spotlight Bento 카드를 적용했습니다.
- **기본 웹 보안 강화** ([`next.config.ts`](next.config.ts)):
  - 기존 무인증 쓰기 API(`/api/comments`) 및 오픈 리다이렉트 위험 API(`/api/checkout`) 제거
  - `Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` 적용
  - `X-Powered-By` 헤더 비활성화 및 의존성 버전 고정

## 폴더 구조

```text
src/
├─ app/
│  ├─ globals.css        # Tailwind v4 테마 토큰 및 네온 유틸리티
│  ├─ layout.tsx         # 폰트(Space Grotesk, Noto Sans KR, JetBrains Mono) 및 SEO 메타데이터
│  ├─ page.tsx           # 메인 Bento 랜딩 페이지
│  ├─ icon.svg           # 네온 파비콘
│  ├─ robots.ts          # robots.txt 자동 생성
│  └─ sitemap.ts         # sitemap.xml 자동 생성
├─ components/
│  ├─ BentoCard.tsx      # 마우스 스포트라이트 + 네온 테두리 Bento 카드
│  ├─ Navbar.tsx         # 상단 글래스 네비게이션
│  ├─ IdentityModule.tsx # 인터랙티브 탭 & 코드 스니펫 카드
│  ├─ ProjectShowcase.tsx# 카테고리 필터 + Bento 프로젝트 그리드
│  └─ ContactBanner.tsx  # 이메일 원클릭 복사 및 외부 링크 배너
└─ data/
   └─ site.ts            # ★ 사이트 문구·프로젝트·스택·링크 통합 수정 파일

public/
└─ og-image.png          # 링크 공유 미리보기 이미지 (1200×630)
```

## 로컬 실행 방법

> Windows PowerShell에서 실행 정책 때문에 `npm` 명령이 차단된다면 `npm.cmd`를 사용하세요.

```powershell
npm.cmd install
npm.cmd run dev
```

브라우저에서 `http://localhost:3000`으로 접속하면 확인할 수 있습니다.

## 프로덕션 검증

```powershell
npm.cmd run typecheck
npm.cmd run lint
npm.cmd run build
```
