---
layout: post
title: "[예시] 단진자 주기의 비선형 보정과 수식·코드 렌더링 테스트"
author: "하윤기"
category: "math"
date: 2026-12-19
tags: ["미분방정식", "수리물리", "KaTeX"]
summary: "미소 각도 근사의 한계와 타원 적분 기반 주기 보정 공식을 통해 수식 및 코드 구문 강조가 정상 작동하는지 확인하는 예시 글입니다."
draft: false
---

물리학에서 복잡한 자연 현상을 다룰 때는 먼저 지배 방정식을 세운 뒤, 적절한 무차원 매개변수를 기준으로 근사를 수행합니다.

## 1. 운동 방정식과 미소 각도 근사

길이 $$L$$인 줄에 매달린 단진자의 각변위를 $$\theta(t)$$라 하면, 운동 방정식은 다음과 같습니다.

$$
\frac{d^2\theta}{dt^2} + \frac{g}{L}\sin\theta = 0
$$

진폭 $$\theta_0$$가 충분히 작을 때 $$\sin\theta \approx \theta$$로 선형화하면 주기는 $$T_0 = 2\pi\sqrt{L/g}$$로 단순화됩니다.

## 2. 대진폭 영역에서의 급수 전개

진폭이 커지면 제1종 완전 타원 적분을 급수로 전개해 보정할 수 있습니다.

$$
T(\theta_0) = 2\pi\sqrt{\frac{L}{g}} \left( 1 + \frac{1}{16}\theta_0^2 + \frac{11}{3072}\theta_0^4 + \mathcal{O}(\theta_0^6) \right)
$$

## 3. Python 검증 코드

```python
import math

def corrected_period(length_m: float, theta0_rad: float, g: float = 9.81) -> float:
    t0 = 2 * math.pi * math.sqrt(length_m / g)
    return t0 * (1 + (theta0_rad ** 2) / 16 + (11 * (theta0_rad ** 4)) / 3072)

print(round(corrected_period(1.0, math.radians(30)), 4))
```
