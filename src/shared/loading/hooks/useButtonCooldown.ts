import { useEffect, useRef, useState } from "react";

type useButtonColdownProps = {
  onPressFn?: () => void;
};

export const useButtonColdown = ({ onPressFn }: useButtonColdownProps) => {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null | number>(null);

  const handlePress = () => {
    if (!isActive) {
      if (onPressFn) {
        onPressFn();
      }

      setSeconds(60);
      setIsActive(true);
    }
  };

  useEffect(() => {
    if (isActive && seconds > 0) {
      timerRef.current = setInterval(() => {
        setSeconds((prev) => prev - 1);
      }, 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, seconds]);

  return { handlePress, seconds, isActive };
};
