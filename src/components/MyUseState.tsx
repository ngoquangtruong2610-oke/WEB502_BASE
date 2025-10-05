import { useState } from "react";
import Button from "./Button";

const MyUseState = () => {
  // state + setState
  const [count, setCount] = useState<number>(0);

  const handleInc = () => {
    setCount(count + 1);
  };

  return (
    <div>
      Count : {count}
      <Button label="Tăng Count" color="blue" onClick={handleInc} />
      <Button
        label="Tăng Count cách 2"
        color="blue"
        onClick={() => setCount(count + 1)}
      />
    </div>
  );
};

export default MyUseState;
