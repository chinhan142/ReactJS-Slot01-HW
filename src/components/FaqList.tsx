import React, { useState } from 'react';
import { FaqItem } from './FaqItem';

interface FaqData {
  question: string;
  answer: string;
}

const FAQ_DATA: FaqData[] = [
  {
    question: 'React là gì và tại sao nên sử dụng nó?',
    answer: 'React là thư viện JavaScript dùng để xây dựng giao diện người dùng (UI) theo cơ chế component-based. React giúp tăng hiệu năng hiển thị nhờ Virtual DOM, thúc đẩy khả năng tái sử dụng mã nguồn và dễ bảo trì dự án.',
  },
  {
    question: 'Sự khác biệt giữa State và Props trong React là gì?',
    answer: 'State là dữ liệu nội bộ được quản lý bên trong chính component đó và có thể thay đổi được theo thời gian (khiến component re-render). Props là dữ liệu được truyền từ component cha xuống component con, chỉ đọc (read-only) đối với component con và không thể tự thay đổi trực tiếp.',
  },
  {
    question: '"Lifting State Up" (Nâng trạng thái) trong React là gì?',
    answer: 'Lifting State Up là kỹ thuật đưa State dùng chung của nhiều component con lên component cha chung gần nhất của chúng. Component cha sau đó sẽ phân phối State này và hàm cập nhật State xuống các component con dưới dạng Props để các con có thể đồng bộ trạng thái với nhau.',
  },
  {
    question: 'Key prop trong React có vai trò gì và tại sao nó quan trọng?',
    answer: 'Key là một thuộc tính chuỗi duy nhất giúp React xác định xem item nào trong danh sách đã được thay đổi, thêm vào hoặc xóa đi khi render mảng. Việc cung cấp key giúp React tối ưu hóa quá trình so khớp Virtual DOM (Reconciliation) và tránh các lỗi render giao diện không mong muốn.',
  },
  {
    question: 'Vòng đời (Lifecycle) của Component trong React là gì?',
    answer: 'Vòng đời component gồm 3 giai đoạn chính: Khởi tạo (Mounting - đưa vào DOM), Cập nhật (Updating - khi State/Props thay đổi), và Hủy bỏ (Unmounting - gỡ khỏi DOM). Trong Class Component, ta quản lý qua các phương thức vòng đời như componentDidMount, shouldComponentUpdate... còn trong Functional Component ta dùng Hook useEffect.',
  },
];

export const FaqList: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div className="faq-list-container">
      <h2 className="faq-title">Câu Hỏi Thường Gặp (FAQs)</h2>
      <p className="faq-subtitle">
        Click vào mỗi câu hỏi để xem câu trả lời. Tại một thời điểm chỉ hiển thị tối đa một câu trả lời.
      </p>
      
      <div className="faq-list">
        {FAQ_DATA.map((faq, index) => (
          <FaqItem
            key={index}
            question={faq.question}
            answer={faq.answer}
            isOpen={activeIndex === index}
            onToggle={() => handleToggle(index)}
          />
        ))}
      </div>
    </div>
  );
};
export default FaqList;
