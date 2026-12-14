export const TestnetBanner = () => {
  return (
    <div
      role="note"
      aria-label="Testnet prototype notice"
      className="w-full bg-primary text-black text-center text-xs md:text-sm px-4 py-2 font-medium relative z-[60]"
    >
      <span className="font-bold uppercase tracking-wide">
        Testnet prototype
      </span>
      <span className="mx-2" aria-hidden="true">
        ·
      </span>
      Sampled runs on Stellar Testnet only. All tokens, balances and
      transactions are for demonstration and have no real-world value.
    </div>
  );
};
