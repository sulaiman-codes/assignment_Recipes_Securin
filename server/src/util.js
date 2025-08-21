// Parse comparator strings like ">=4.5", "<=120", "=300"
export function parseComparator(input) {
if (!input) return null;
const m = input.match(/^(<=|>=|=|<|>)\s*(\d+(?:\.\d+)?)$/);
if (!m) return null;
return { op: m[1], value: Number(m[2]) };
}


export function nullableNumber(n) {
if (n === null || n === undefined) return null;
const num = Number(n);
return Number.isFinite(num) ? num : null;
}