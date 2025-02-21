export const trimPayloadjs = (data, seen = new WeakSet()) => {
    if (data === null || data === undefined) return data;
  
    if (typeof data === 'string') return data.trim();
    if (typeof data !== 'object') return data;
  
    if (data instanceof Date) return data;
    if (data instanceof Set) return Array.from(data).map(item => trimPayloadjs(item, seen));
    if (data instanceof Map) {
      return Array.from(data.entries()).reduce((acc, [key, value]) => {
        acc[key] = trimPayloadjs(value, seen);
        return acc;
      }, {});
    }
  
    if (seen.has(data)) return data;
    seen.add(data);
  
    if (Array.isArray(data)) {
      return data.map(item => trimPayloadjs(item, seen));
    }
  
    // Process objects while preserving keys with undefined values
    return Object.keys(data).reduce((acc, key) => {
      acc[key] = trimPayloadjs(data[key], seen);
      return acc;
    }, {});
  };