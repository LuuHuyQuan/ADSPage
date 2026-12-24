/** Ảnh trong khung, mở dần khi cuộn tới và trôi nhẹ khi đi qua màn hình. */
export default function Photo({ src }) {
  return <div className="photo" data-fx="photo"><img src={src} alt="" loading="lazy" /></div>;
}
