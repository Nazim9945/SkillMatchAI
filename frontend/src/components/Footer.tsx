function Footer() {
  return (
    <footer className="border-t border-red-500/20 px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
      <span
        style={{ fontFamily: "'Syne', sans-serif" }}
        className="font-bold  text-sm capitalize"
      >
        skillMatchAI
      </span>
      <span className="ml-20">©️ {new Date().getFullYear()} SkillMatchAI. All rights reserved.</span>
      <div className="flex gap-5">
        {["Privacy", "Terms", "Contact"].map((i) => (
          <a key={i} href="#" className=" transition-colors">
            {i}
          </a>
        ))}
      </div>
    </footer>
  );
}

export default Footer;
