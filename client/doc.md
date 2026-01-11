## 1 Routing

Trong app/ chỉ folder nào có file page.tsx mới tính là 1 route
VD:

- app/page.txs -> URL: /
- app/authentication/sign-in/page.tsx -> URL: /authentication/sign-in

## 2 Folder Structure

### Components

- Ứng với mỗi page thì sẽ có 1 folder tương ứng trong components

VD: app/authentication/sign-in/page.tsx -> app/components/authentication/sign-in/[your-component-here]

### libs/api

- Tương tự như components
- Với mỗi page.tsx, nếu có call api thì tạo 1 file .ts để fetch tới api
- Để ý cache, xem nên sử dụng no-store, revalidate, ...

## 3 Shadcn

- Mỗi component muốn sử dụng phải add trước bằng CLI
- Xem chi tiết tại (Bỏ qua mục create project): https://ui.shadcn.com/docs/installation/next
