export default function BackgroundAtmosphere() {
  return (
    <div aria-hidden="true" className="fixed inset-0 -z-10 overflow-hidden bg-paper">
      {/* Three large, very low-opacity blurred pastel fields that drift slowly. */}
      <div
        className="animate-drift1 absolute -left-[10%] -top-[15%] h-[60vw] w-[60vw] rounded-full opacity-[0.28] blur-[110px]"
        style={{ background: "radial-gradient(circle, #EFDCC9 0%, transparent 70%)" }}
      />
      <div
        className="animate-drift2 absolute -right-[15%] top-[10%] h-[55vw] w-[55vw] rounded-full opacity-[0.24] blur-[120px]"
        style={{ background: "radial-gradient(circle, #DEDAE9 0%, transparent 70%)" }}
      />
      <div
        className="animate-drift3 absolute bottom-[-20%] left-[20%] h-[65vw] w-[65vw] rounded-full opacity-[0.22] blur-[130px]"
        style={{ background: "radial-gradient(circle, #E4CBC8 0%, transparent 70%)" }}
      />
      <div className="paper-grain" />
    </div>
  );
}
