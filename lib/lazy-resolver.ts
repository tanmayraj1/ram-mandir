import type { FieldValues, Resolver } from 'react-hook-form';

type Schemas = typeof import('./schemas');
type SchemaName = { [K in keyof Schemas]: K extends `${string}Schema` ? K : never }[keyof Schemas];

/**
 * React Hook Form resolver that fetches zod and the schema on the first validation (usually the first
 * submit) instead of shipping them in the page's initial JS. Same messages and behaviour as zodResolver.
 */
export function lazyResolver<T extends FieldValues>(name: SchemaName): Resolver<T> {
  return async (values, context, options) => {
    const [{ zodResolver }, schemas] = await Promise.all([import('@hookform/resolvers/zod'), import('./schemas')]);
    const resolve = zodResolver(schemas[name] as Parameters<typeof zodResolver>[0]) as unknown as Resolver<T>;
    return resolve(values, context, options);
  };
}
