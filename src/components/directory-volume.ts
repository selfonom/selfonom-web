type DirectoryVolume = {
  allTimeVolumeUsd: number | null;
  volumeStatus: string;
};

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function directoryVolumePresentation(agent: DirectoryVolume) {
  const amount = agent.allTimeVolumeUsd ?? 0;
  const formatted = usd.format(amount);
  const complete = agent.volumeStatus === "complete" && agent.allTimeVolumeUsd !== null;
  const coverage = complete
    ? "Verified all-time volume"
    : agent.volumeStatus === "unpriced_activity"
      ? "Some activity has no verified USD price"
      : agent.volumeStatus === "partial"
        ? "Historical coverage is incomplete"
        : "Historical coverage has not been verified";
  return {
    formatted,
    label: `${complete ? "All-time" : "Recorded"} volume ${formatted}. ${coverage}.`,
    title: `${complete ? "All-time" : "Recorded"} USD volume. ${coverage}.`,
  };
}
