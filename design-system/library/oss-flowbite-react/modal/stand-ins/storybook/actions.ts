// Stand-in: the repo's Storybook helper 'action' is not installed here. It returns a function that does nothing, so clicks in the example have no effect.
export const action = (_name: string) => (..._args: unknown[]) => {};
