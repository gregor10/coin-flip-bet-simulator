const Card = function Card(props: TCardProps) {
  const { children } = props;

  return <div className="bg-surface-card rounded-2xl p-4">{children}</div>;
};

export default Card;

type TCardProps = {
  children?: React.ReactNode;
};
