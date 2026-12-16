# ALIAF demo — design notes
- Style: calm, light, Apple-like. Backgrounds #F5F5F7 / #FFFFFF. Text #0B1030 / #2A3057 / #5E6480.
- Brand: blue #0000C8 (hover #0000F8), used only for primary buttons/links; green #18B048 for dots, badges and accents.
- Type: IBM Plex Sans Arabic (AR) / IBM Plex Sans (EN, numbers). Display 36–60px, weight 600.
- Components: green-dot eyebrow, 56×3 blue→green rule, product pedestal (.stage/.floor), stat cards, spec tables with gradient top line, grayscale logo wall.
- Motion: fade-up on scroll (.rv), 4px hover lift; respects prefers-reduced-motion.
- Rules: no prices/quotes; CTA «ناقش متطلبات مشروعك»; unknown data shown with «بانتظار» tags, unverified claims with dashed "verify" tags.
- Build: `python3 src/build.py` regenerates all HTML from src/*.py. Screenshots: `python3 src/shots.py`.
