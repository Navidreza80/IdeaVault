export default function DemoServerContent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="relative z-10 py-24 px-4 w-full mx-auto text-center overflow-hidden bg-gradient-to-br from-[#fdfbfb] to-[#ebedee]">
      {/* Background Elements */}
      <div className="absolute bottom-0 left-0 h-0.5 w-full bg-gradient-to-l from-transparent via-indigo-600 to-transparent" />
      <div className="absolute top-[-100px] left-[-100px] w-[300px] h-[300px] bg-blue-300 opacity-20 rounded-full blur-3xl z-0" />
      <div className="absolute bottom-[-120px] right-[-120px] w-[350px] h-[350px] bg-indigo-300 opacity-20 rounded-full blur-3xl z-0" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </section>
  );
}
