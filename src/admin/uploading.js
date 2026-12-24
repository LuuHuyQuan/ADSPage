import { createContext } from 'react';

/** Báo số ảnh đang tải lên (+1 khi bắt đầu, -1 khi xong), để tạm khóa việc chuyển phần: chuyển giữa chừng thì ảnh có thể vào nhầm mục. */
export const UploadingContext = createContext(() => {});
