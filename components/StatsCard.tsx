interface Props {
  title: string;
  value: string | number;
}

const StatsCard = ({ title, value }: Props) => {
  return (
    <div className="stats-card">
      <div>
        <h2>{title}</h2>
        <span>{value}</span>
      </div>
    </div>
  );
};

export default StatsCard;