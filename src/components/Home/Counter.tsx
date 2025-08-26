import { useAppSelector, useAppDispatch } from "../../hooks";
import { increment, decrement } from "../../slices/counterSlice";

export default function Counter() {
  const count = useAppSelector((s) => s.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div className="flex items-center gap-4">
      <button className="px-4 py-2 bg-primary text-white rounded"
              onClick={() => dispatch(decrement())}>−</button>
      <span className="text-2xl font-semibold w-12 text-center">{count}</span>
      <button className="px-4 py-2 bg-accent text-gray-900 rounded"
              onClick={() => dispatch(increment())}>+</button>
    </div>
  );
}
