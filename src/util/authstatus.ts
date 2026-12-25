/// <reference lib="dom" />
export default fetch("/authstatus").then((res) => res.json());
