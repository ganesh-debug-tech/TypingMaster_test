-- Insert typing test texts (only if table is empty)
INSERT IGNORE INTO text_content (category, content, difficulty) VALUES
-- Quotes - Easy
('quotes', 'The only way to do great work is to love what you do.', 'easy'),
('quotes', 'In the middle of difficulty lies opportunity.', 'easy'),
('quotes', 'Life is what happens when you are busy making other plans.', 'easy'),
('quotes', 'The future belongs to those who believe in the beauty of their dreams.', 'easy'),
('quotes', 'It is during our darkest moments that we must focus to see the light.', 'easy'),

-- Quotes - Medium
('quotes', 'Success is not final, failure is not fatal: it is the courage to continue that counts.', 'medium'),
('quotes', 'Innovation distinguishes between a leader and a follower.', 'medium'),
('quotes', 'The greatest glory in living lies not in never falling, but in rising every time we fall.', 'medium'),
('quotes', 'The way to get started is to quit talking and begin doing.', 'medium'),
('quotes', 'If life were predictable it would cease to be life and be without flavor.', 'medium'),

-- Quotes - Hard
('quotes', 'It is our choices, Harry, that show what we truly are, far more than our abilities.', 'hard'),
('quotes', 'Two things are infinite: the universe and human stupidity; and I am not sure about the universe.', 'hard'),
('quotes', 'For every minute you are angry you lose sixty seconds of happiness.', 'hard'),
('quotes', 'The pessimist sees difficulty in every opportunity; the optimist sees opportunity in every difficulty.', 'hard'),
('quotes', 'You must be the change you wish to see in the world.', 'hard'),

-- Code - Easy
('code', 'console.log("Hello World");', 'easy'),
('code', 'for (let i = 0; i < 10; i++) { console.log(i); }', 'easy'),
('code', 'const x = 5; const y = 10; console.log(x + y);', 'easy'),
('code', 'function add(a, b) { return a + b; }', 'easy'),
('code', 'let arr = [1, 2, 3]; arr.push(4);', 'easy'),

-- Code - Medium
('code', 'const fetchData = async () => { const res = await fetch("/api/data"); return res.json(); };', 'medium'),
('code', 'export default function App() { return <div className="app"><h1>Hello</h1></div>; }', 'medium'),
('code', 'class User { constructor(name, email) { this.name = name; this.email = email; } }', 'medium'),
('code', 'const users = people.filter(p => p.age > 18).map(p => p.name);', 'medium'),
('code', 'try { JSON.parse(input); } catch (e) { console.error("Invalid JSON"); }', 'medium'),

-- Code - Hard
('code', 'const memoize = fn => { const cache = new Map(); return (...args) => cache.get(JSON.stringify(args)) || cache.set(JSON.stringify(args), fn(...args)).get(JSON.stringify(args)); };', 'hard'),
('code', 'async function* paginate(url, perPage = 10) { let page = 1; while (true) { const res = await fetch(`${url}?page=${page}&per_page=${perPage}`); if (!res.ok) return; yield await res.json(); page++; } }', 'hard'),
('code', 'export const createStore = (reducer, initialState) => { let state = initialState; const listeners = []; return { getState: () => state, dispatch: (action) => { state = reducer(state, action); listeners.forEach(l => l()); }, subscribe: (l) => { listeners.push(l); return () => listeners.splice(listeners.indexOf(l), 1); } }; };', 'hard'),
('code', 'const debounce = (fn, delay) => { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; };', 'hard'),
('code', 'const pipe = (...fns) => (x) => fns.reduce((v, f) => f(v), x); const transform = pipe(addOne, double, square);', 'hard'),

-- Paragraphs - Easy
('paragraphs', 'The quick brown fox jumps over the lazy dog. This simple sentence contains every letter of the English alphabet. It has been used for decades in typing tests and font displays.', 'easy'),
('paragraphs', 'Technology is best when it brings people together. In our modern world, computers and smartphones help us stay connected with friends and family across the globe.', 'easy'),
('paragraphs', 'Reading is to the mind what exercise is to the body. Books can transport us to different worlds and teach us about people and cultures we might never encounter.', 'easy'),
('paragraphs', 'The sun rises in the east and sets in the west. Every day brings new opportunities to learn something new and grow as a person. Embrace each moment with gratitude.', 'easy'),
('paragraphs', 'A good programmer looks both ways before crossing a one-way street. Clean code is not just about making things work, it is about making things easy to understand.', 'easy'),

-- Paragraphs - Medium
('paragraphs', 'Artificial intelligence is transforming industries across the globe. From healthcare to finance, machine learning algorithms are being deployed to solve complex problems that were previously thought to be unsolvable by computers.', 'medium'),
('paragraphs', 'The art of programming is the art of organizing complexity. A skilled developer can take millions of lines of code and make them understandable and maintainable for the entire team.', 'medium'),
('paragraphs', 'Cloud computing has revolutionized how businesses deploy and scale applications. Instead of managing physical servers, developers can focus on building features while cloud providers handle the infrastructure.', 'medium'),
('paragraphs', 'Open source software has become the backbone of modern technology. Linux powers most servers, Kubernetes orchestrates containers, and countless libraries make development faster and more efficient.', 'medium'),
('paragraphs', 'Web development continues to evolve at a rapid pace. Frameworks like React, Angular, and Vue have changed how we build user interfaces, making them more interactive and responsive than ever before.', 'medium'),

-- Paragraphs - Hard
('paragraphs', 'Distributed systems present unique challenges that require careful consideration of network partitions, eventual consistency, and fault tolerance. The CAP theorem reminds us that we can only guarantee two of three properties: consistency, availability, and partition tolerance.', 'hard'),
('paragraphs', 'Quantum computing promises to solve problems that are intractable for classical computers. By leveraging quantum mechanical phenomena like superposition and entanglement, quantum algorithms can explore solution spaces exponentially faster than their classical counterparts.', 'hard'),
('paragraphs', 'The cybersecurity landscape is constantly evolving as both attackers and defenders develop increasingly sophisticated techniques. Zero-trust architectures, behavioral analytics, and threat intelligence platforms represent the cutting edge of defensive security strategies.', 'hard'),
('paragraphs', 'Compiler optimization is a fascinating area of computer science where theory meets practical engineering. Techniques like loop unrolling, dead code elimination, and register allocation can dramatically improve the performance of generated machine code.', 'hard'),
('paragraphs', 'The philosophy of functional programming emphasizes the mathematical foundations of computation. By avoiding mutable state and side effects, purely functional programs are inherently more predictable and easier to reason about, though they may require different approaches to problem solving.', 'hard');
