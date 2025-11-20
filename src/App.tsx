const activities = [
  {
    name: "Guitar",
    targetTime: {
      hours: 10,
      minutes: 0,
      seconds: 0,
    },
    repeat: 0b0000000,
    earnsBreakTime: 1,
  },
  {
    name: "Read",
    targetTime: {
      hours: 0,
      minutes: 45,
      seconds: 0,
    },
    repeat: 0b1111111,
    earnsBreakTime: 1,
  },
  {
    name: "Sleep",
    targetTime: {
      hours: 8,
      minutes: 0,
      seconds: 0,
    },
    repeat: 0b1111111,
    earnsBreakTime: 0,
  },
  {
    name: "Brilliant.org",
    targetTime: {
      hours: 0,
      minutes: 30,
      seconds: 0,
    },
    repeat: 0b1111111,
    earnsBreakTime: 1,
  },
  {
    name: "Work Out",
    targetTime: {
      hours: 1,
      minutes: 0,
      seconds: 0,
    },
    repeat: 0b0101010,
    earnsBreakTime: 1,
  },
];

function App() {
  return <div className="w-full h-full bg-black text-neutral-50">Todo</div>;
}

export default App;
