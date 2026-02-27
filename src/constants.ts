export const WORD_LISTS = {
  lowercase: [
    "the", "quick", "brown", "fox", "jumps", "over", "lazy", "dog", "system", "matrix",
    "cyber", "terminal", "access", "granted", "denied", "override", "protocol", "uplink",
    "downlink", "server", "client", "network", "firewall", "encryption", "decryption",
    "binary", "digital", "analog", "virtual", "reality", "interface", "hardware", "software"
  ],
  mixed: [
    "Mainframe", "Cyberdyne", "Skynet", "Neo", "Trinity", "Morpheus", "Zion", "Oracle",
    "AgentSmith", "Sentinel", "Nebuchadnezzar", "Construct", "Simulation", "Anomalies",
    "Program", "SourceCode", "Kernel", "Runtime", "Execution", "MemoryLeak", "Buffer"
  ],
  code: [
    "const", "function", "return", "import", "export", "async", "await", "Promise",
    "Array.map()", "Object.keys()", "<div>", "</span>", "=>", "===", "!==", "&&", "||",
    "console.log()", "useEffect(() => {})", "useState(null)", "interface", "type"
  ],
  numeric: [
    "101010", "1337", "8080", "443", "3000", "192.168.1.1", "255.255.255.0", "127.0.0.1",
    "404", "500", "200", "2024", "2077", "9999", "0000", "123456", "9876543210"
  ]
};

export const generateText = (streams: string[], length: number = 20): string => {
  const pool: string[] = [];
  streams.forEach(stream => {
    pool.push(...(WORD_LISTS[stream as keyof typeof WORD_LISTS] || []));
  });
  
  if (pool.length === 0) pool.push(...WORD_LISTS.lowercase);

  const result: string[] = [];
  for (let i = 0; i < length; i++) {
    result.push(pool[Math.floor(Math.random() * pool.length)]);
  }
  
  return result.join(' ');
};
