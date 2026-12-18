---
name: "SUBIN Technologies"
description: "Hệ thống thiết kế hiện đại, tối giản và chuyên nghiệp cho website giới thiệu công ty công nghệ SUBIN Technologies."
---

## Overview

SUBIN Technologies mang phong cách **Corporate / Modern** kết hợp **Minimalism**: bố cục thông thoáng, phân cấp thị giác rõ ràng, sử dụng khoảng trắng chủ động và các lớp nền sáng sạch để làm nổi bật nội dung công nghệ, sản phẩm và hoạt động nghiên cứu. Thương hiệu hướng đến sự tin cậy, minh bạch và tiên phong với thông điệp *Technology for a Better Tomorrow*.

## Colors

Bảng màu kết hợp sắc xanh navy sâu (`#101B32`) tạo nền tảng vững chãi, xanh dương công nghệ (`#2868F5`) cho hành động chính và xanh cyan (`#00D4E8`) làm điểm nhấn hiện đại trên nền trắng (`#FFFFFF`) và xám nhạt (`#F5F7FA`).

- **Brand Tokens:** Giữ nguyên các mã màu nhận diện của SUBIN Technologies (`brand-navy`, `brand-blue`, `brand-cyan`, `brand-white`, `brand-gray`).
- **Primary & Secondary:** `primary` (`#004FD1`) đảm bảo độ tương phản WCAG AA với chữ trắng, trong khi `primary-container` (`#2868F5`) và `brand-cyan` (`#00D4E8`) được dùng cho các vùng nhấn, biểu tượng và chi tiết công nghệ.
- **Surfaces:** Nền chính trắng tinh khiết (`#FFFFFF`) kết hợp nền phụ xám nhạt (`#F5F7FA`) để phân tách các phân khu nội dung mà không cần lạm dụng đường viền.

```yaml
colors:
  brand-navy: "#101B32"
  brand-blue: "#2868F5"
  brand-cyan: "#00D4E8"
  brand-white: "#FFFFFF"
  brand-gray: "#F5F7FA"
  success: "#0F8A5F"
  on-success: "#0B0B0B"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#004FD1"
    on-primary: "#FFFFFF"
    primary-container: "#2868F5"
    on-primary-container: "#FFFFFF"
    secondary: "#006973"
    on-secondary: "#FFFFFF"
    secondary-container: "#CEF8FF"
    on-secondary-container: "#004F57"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#101B32"
    surface: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F7FA"
    surface-container: "#E9EDFF"
    surface-container-high: "#E1E8FF"
    on-surface: "#101B32"
    on-surface-variant: "#424655"
    outline: "#737686"
    outline-variant: "#C3C6D8"
    inverse-surface: "#101B32"
    inverse-on-surface: "#FFFFFF"
    inverse-primary: "#B4C5FF"
  dark:
    primary: "#B4C5FF"
    on-primary: "#002A78"
    primary-container: "#2868F5"
    on-primary-container: "#FFFFFF"
    secondary: "#60EDFF"
    on-secondary: "#00363C"
    secondary-container: "#00D2E5"
    on-secondary-container: "#00555E"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#101B32"
    on-background: "#F5F7FA"
    surface: "#101B32"
    surface-container-lowest: "#071329"
    surface-container-low: "#141F36"
    surface-container: "#1F2A41"
    surface-container-high: "#2A344D"
    on-surface: "#FFFFFF"
    on-surface-variant: "#C3C6D8"
    outline: "#8D90A1"
    outline-variant: "#424655"
    inverse-surface: "#FFFFFF"
    inverse-on-surface: "#101B32"
    inverse-primary: "#004FD1"
```

## Typography

Hệ thống chữ kết hợp **Manrope** cho tiêu đề (đường nét hình học hiện đại, sắc sảo) và **Be Vietnam Pro** cho nội dung, nhãn điều hướng và biểu mẫu (tối ưu hiển thị dấu tiếng Việt rõ nét ở mọi kích thước).

```yaml
typography:
  display-lg:
    fontFamily: "Manrope"
    fontSize: 52px
    fontWeight: 800
    lineHeight: 60px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Manrope"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 48px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Manrope"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Manrope"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 40px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Manrope"
    fontSize: 24px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Manrope"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Manrope"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Be Vietnam Pro"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Be Vietnam Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
```

## Layout & Spacing

Bố cục sử dụng lưới **12 cột linh hoạt** (chiều rộng tối đa `1280px` cho nội dung chính trên máy tính, thu về 1 cột trên điện thoại với padding ngang `16px`–`24px`). Thang khoảng cách tuân theo bội số `4px` / `8px`.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 48px
  section-lg: 72px
  page-margin: 24px
```

## Elevation & Depth

Ưu tiên phân tách tầng bằng **Tonal layers** (chuyển tiếp giữa nền trắng `#FFFFFF` và xám nhạt `#F5F7FA`) kết hợp **Low-contrast outlines** (`1px` viền `outline-variant` độ mờ nhẹ). Chỉ sử dụng bóng đổ mềm (`shadow-sm` / `shadow-md`) cho các thẻ tương tác khi di chuột hoặc hộp thoại tìm kiếm.

## Shapes

Ngôn ngữ hình khối sắc nét nhưng thân thiện: nút bấm và ô nhập liệu dùng bo góc `8px` (`DEFAULT`), thẻ nội dung dùng `12px` (`md`) hoặc `16px` (`lg`), và nhãn lọc/huy hiệu dùng `9999px` (`full`).

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Chuyển động nhanh, dứt khoát và tiết chế. Phản hồi hover/focus diễn ra trong `150ms`, chuyển đổi trạng thái bộ lọc hoặc mở menu trong `250ms` với đường cong giảm tốc mượt mà. Tôn trọng `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 250ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Giọng văn:** Chuyên nghiệp, rõ ràng, hiện đại và gần gũi với bối cảnh công nghệ tại Việt Nam. Tránh sáo rỗng, tập trung vào giá trị thực tế của từng giải pháp và sản phẩm.
- **Viết hoa:** Viết hoa đầu câu cho tiêu đề, nút bấm và mục điều hướng; tên thương hiệu `SUBIN Technologies` và tên sản phẩm (`EVERLIGHT`, `BookCycle`, `Hue Explorer`, `Student Hub`) giữ nguyên định dạng chuẩn.
- **Nhãn hành động:** Dùng động từ cụ thể như `Xem chi tiết`, `Tìm hiểu thêm`, `Gửi liên hệ`, `Nộp hồ sơ ứng tuyển`, `Quay lại danh sách sản phẩm`.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
