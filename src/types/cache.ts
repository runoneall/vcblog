export type UseCache = {
  cache: (option: {
    no_cache?: boolean;
    max_age?: number;
    s_max_age?: number;
  }) => void;
};
