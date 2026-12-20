---
layout: post
title: "여기에 글 제목을 입력하세요"
author: "하윤기" # _config.yml의 members id와 동일하게 입력 (하윤기 / 김태휘 / 박준수)
category: "math" # math | optics | policy 중 선택
date: 2026-12-19
tags: ["태그1", "태그2"]
summary: "글 목록 카드에 표시될 1~2줄 핵심 요약을 작성하세요."
draft: false # 임시저장(비공개)하려면 true로 변경
---

여기에 본문을 작성합니다.

## 1. 수식 작성 예시 (LaTeX)

인라인 수식은 `$$...$$`로 감싸면 언더스코어(`_`)나 별표(`*`)가 마크다운으로 깨지지 않고 안전하게 렌더링됩니다. 예: $$a_1 + a_2 = \sum_{i=1}^{2} a_i$$

블록 수식은 위아래로 빈 줄을 두고 `$$`로 감쌉니다.

$$
\frac{d^2\theta}{dt^2} + \frac{g}{L}\sin\theta = 0
$$

## 2. 이미지 삽입 예시 (대체 텍스트 alt + 캡션)

이미지는 `assets/images/YYYY-MM-DD-제목/` 폴더에 업로드한 뒤 아래처럼 불러옵니다.

<figure>
  <img src="{{ '/assets/images/2026-12-19-sample/diagram.png' | relative_url }}" alt="단진자 운동 다이어그램 설명" />
  <figcaption>그림 1. 이미지 캡션을 여기에 작성합니다.</figcaption>
</figure>

## 3. 코드 블록 예시

```python
import numpy as np

def pendulum_period(L, g=9.81):
    return 2 * np.pi * np.sqrt(L / g)
```
