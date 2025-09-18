export const Radio = ({
  values,
  name,
  label,
  value,
  onChange,
}: {
  values: string[];
  name: string;
  label: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) => {
  return (
    <div className="text-[14px] flex flex-col gap-[8px] ">
      <p className=" font-medium">{label}</p>
      <div className="flex gap-[12px]">
        {values.map((val) => (
          <label className="flex gap-[4px]" key={val}>
            <input
              type="radio"
              name={name}
              value={val}
              checked={value === val}
              onChange={onChange}
            />
            {val}
          </label>
        ))}
      </div>
    </div>
  );
};
