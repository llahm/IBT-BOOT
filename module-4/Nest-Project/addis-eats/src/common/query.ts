import {
  registerDecorator,
  type ValidationArguments,
  type ValidationOptions,
} from 'class-validator';

export interface SortSpec<TField extends string> {
  field: TField;
  direction: 'asc' | 'desc';
}

export function parseSortSpec<TField extends string>(raw: unknown): unknown {
  if (typeof raw !== 'string') return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;
  if (trimmed.startsWith('-')) {
    return {
      field: trimmed.slice(1) as TField,
      direction: 'desc',
    } satisfies SortSpec<TField>;
  }
  return {
    field: trimmed as TField,
    direction: 'asc',
  } satisfies SortSpec<TField>;
}

export function parseBooleanQuery(value: unknown): unknown {
  if (value === 'true' || value === true) return true;
  if (value === 'false' || value === false) return false;
  return value;
}

export function IsSortSpec(
  allowedFields: readonly string[],
  validationOptions?: ValidationOptions,
): PropertyDecorator {
  return (object: object, propertyName: string | symbol) => {
    registerDecorator({
      name: 'isSortSpec',
      target: object.constructor,
      propertyName: String(propertyName),
      constraints: [allowedFields],
      options: {
        message: (args: ValidationArguments) => {
          const fields = (args.constraints[0] as readonly string[]).join(', ');
          return `${args.property} must be one of [${fields}] (optionally prefixed with "-" for descending order)`;
        },
        ...validationOptions,
      },
      validator: {
        validate(value: unknown, args: ValidationArguments): boolean {
          if (typeof value !== 'object' || value === null) return false;
          const candidate = value as Record<string, unknown>;
          const fields = args.constraints[0] as readonly string[];
          return (
            typeof candidate.field === 'string' &&
            fields.includes(candidate.field) &&
            (candidate.direction === 'asc' || candidate.direction === 'desc')
          );
        },
      },
    });
  };
}
