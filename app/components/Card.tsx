const Card = ({
  image,
  icon,
  title,
  content,
}: {
  image: string;
  icon: string;
  title: string;
  content: string;
}) => {
  return (
    <div className="size-84  rounded-3xl bg-gray-100 h-96">
      <img src={image} alt="image" className="h-1/2 w-full rounded-t-2xl" />
      <div className="px-9">
        <div className="flex gap-3 mt-5">
        <img src={icon} alt="image"/>
        <h1 className="leading-4xl text-2xl ">{title}</h1></div>
        <p className="text-xl leading-8 font-semibold">{content}</p>
        
      </div>
    </div>
  );
};

export default Card;
