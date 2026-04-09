"use client";
import { useState } from "react";

const initialData = [4, 7, 2, 8, 10, 3, 1, 9, 5, 6].map((val, id) => ({
  val,
  id,
}));

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function QuickSortPage() {
  const [items, setItems] = useState(initialData);
  const [pivotId, setPivotId] = useState<number | null>(null);
  const [comparingId, setComparingId] = useState<number | null>(null);
  const [sorting, setSorting] = useState(false);

  const partition = async (
    arr: typeof initialData,
    low: number,
    high: number,
  ) => {
    let pIdx = high;
    setPivotId(arr[pIdx].id);
    await delay(800);

    let pointer = low;

    while (pointer < pIdx) {
      setComparingId(arr[pointer].id);
      await delay(1000);

      if (arr[pointer].val > arr[pIdx].val) {
        const itemJ = arr[pointer];

        arr.splice(pIdx + 1, 0, itemJ);
        arr.splice(pointer, 1);

        pIdx--;
        setItems([...arr]);
        await delay(800);
      } else {
        pointer++;
      }
    }

    setComparingId(null);
    return pIdx;
  };

  const quickSort = async (
    arr: typeof initialData,
    low: number,
    high: number,
  ) => {
    if (low < high) {
      const pivotIdx = await partition(arr, low, high);
      await quickSort(arr, low, pivotIdx - 1);
      await quickSort(arr, pivotIdx + 1, high);
    }
  };

  const startSort = async () => {
    if (sorting) return;
    setSorting(true);
    const data = [...items];
    await quickSort(data, 0, data.length - 1);
    setPivotId(null);
    setSorting(false);
  };

  const reset = () => {
    setItems(initialData);
    setPivotId(null);
    setComparingId(null);
  };

  return (
    <div className="flex flex-col items-center p-10 bg-zinc-950 h-screen justify-center  min-w-150">
      <h2 className="text-zinc-100 text-xl font-bold mb-10 uppercase tracking-widest text-center">
        Quick Sort <br />{" "}
        <span className="text-sm font-normal text-zinc-500 text-nowrap">
          DIVIDIR PARA CONQUISTAR
        </span>
      </h2>

      <div className="relative h-64 w-125 mb-12 flex items-end">
        <div className="absolute bottom-0 w-full h-px bg-zinc-800"></div>

        {items.map((item, index) => {
          const posX = index * 50;
          const isPivot = pivotId === item.id;
          const isComparing = comparingId === item.id;

          return (
            <div
              key={item.id}
              className={`absolute bottom-0 w-10 rounded-t-lg flex items-end justify-center pb-2 font-mono text-sm font-black transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]
                ${
                  isPivot
                    ? "bg-yellow-400 text-black z-30 scale-110 shadow-[0_0_25px_rgba(250,204,21,0.4)]"
                    : isComparing
                      ? "bg-red-500 text-white z-20 scale-105"
                      : "bg-indigo-600 text-white z-10"
                }
              `}
              style={{
                height: `${item.val * 20}px`,
                transform: `translateX(${posX}px)`,
                marginBottom: isComparing || isPivot ? "10px" : "0px",
              }}
            >
              {item.val}
              {isPivot && (
                <span className="absolute -top-8 left-0 w-full text-center text-yellow-400 text-[10px] font-bold">
                  PIVÔ
                </span>
              )}
            </div>
          );
        })}
      </div>

      <div className="flex gap-4">
        <button
          onClick={startSort}
          disabled={sorting}
          className="bg-white hover:bg-zinc-200 disabled:bg-zinc-800 disabled:text-zinc-500 text-black px-10 py-3 rounded-full font-black transition-all"
        >
          {sorting ? "ORDENANDO..." : "ORDENAR AGORA"}
        </button>
        <button
          onClick={reset}
          disabled={sorting}
          className="px-6 py-3 text-zinc-400 hover:text-white font-bold transition-colors"
        >
          RESETAR
        </button>
      </div>
    </div>
  );
}
