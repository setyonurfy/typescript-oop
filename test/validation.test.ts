import z from 'zod';

describe('validation', () => {
  interface User {
    nama: string;
    umur: number;
  }
  it('Type Guards', () => {
    function isUser(data: unknown): data is User {
      if (typeof data !== 'object' || data === null) {
        return false;
      }

      const record = data as Record<string, unknown>;
      return typeof record.nama === 'string' && typeof record.umur === 'number' && !Number.isNaN(record.umur);
    }

    const hasil = JSON.parse('{ "nama": "Budi" }');

    if (isUser(hasil)) {
      console.info(hasil.umur.toFixed(0));
    } else {
      console.info('Data tidak valid');
    }
  });
  it('zod dasar', () => {
    const UserSchema = z.object({
      nama: z.string(),
      umur: z.number(),
    });

    type User = z.infer<typeof UserSchema>;

    const data = JSON.parse('{ "nama": "Budi" }');

    const hasil = UserSchema.safeParse(data);

    if (hasil.success) {
      const user: User = hasil.data;
      console.info(user.umur.toFixed(0));
    } else {
      for (const issue of hasil.error.issues) {
        const field = issue.path.length > 0 ? issue.path.join('.') : 'root';
        console.info(`${field}: ${issue.message}`);
      }
    }
  });
  it('zod scanner', () => {
    const RegisterSchema = z.object({
      nama: z.string().min(2),
      email: z.email(),
      umur: z.number().int().min(17),
      peran: z.enum(['admin', 'user']).default('user'),
      alamat: z.object({
        kota: z.string(),
      }),
      hobi: z.array(z.string()).max(3),
    });

    type RegisterInput = z.infer<typeof RegisterSchema>;

    const data = JSON.parse(`{
        "nama": "B",
        "email": "budi-at-mail.com",
        "umur": 15,
        "alamat": { "kota": "Jakarta" },
        "hobi": ["coding", "gim", "musik", "olahraga"]
      }`);

    const hasil = RegisterSchema.safeParse(data);

    if (hasil.success) {
      const validData: RegisterInput = hasil.data;
      console.info(validData);
    } else {
      for (const issue of hasil.error.issues) {
        const field = issue.path.length > 0 ? issue.path.join('.') : 'root';
        console.info(`${field}: ${issue.message}`);
      }
    }
  });
  it('api + zod', () => {
    async function fakeFetch(url: string): Promise<{ ok: boolean; json: () => Promise<unknown> }> {
      if (url === '/users/1') {
        return { ok: true, json: async () => ({ id: 1, nama: 'Budi' }) };
      }
      if (url === '/users/2') {
        return { ok: true, json: async () => ({ id: 2 }) };
      }
      if (url === '/offline') {
        throw new Error('Network down');
      }
      if (url === '/rusak') {
        return {
          ok: true,
          json: async () => {
            throw new SyntaxError('Unexpected token < in JSON');
          },
        };
      }
      return { ok: false, json: async () => ({}) };
    }

    class HttpError extends Error {
      readonly kind = 'http' as const;

      constructor(public readonly url: string, message?: string) {
        super(message ?? `Request HTTP gagal untuk ${url}`);
        this.name = 'HttpError';
      }
    }

    class ValidationError extends Error {
      readonly kind = 'validation' as const;

      constructor(public readonly url: string, public readonly issues: z.core.$ZodIssue[], message?: string) {
        super(message ?? `Validasi gagal untuk ${url}`);
        this.name = 'ValidationError';
      }
    }

    class NetworkError extends Error {
      readonly kind = 'network' as const;

      constructor(public readonly url: string, message?: string) {
        super(message ?? `Error jaringan untuk ${url}`);
        this.name = 'NetworkError';
      }
    }

    type Result<T> = { ok: true; data: T } | { ok: false; error: HttpError | ValidationError | NetworkError };

    async function safeFetchApi<S extends z.ZodType>(url: string, schema: S): Promise<Result<z.infer<S>>> {
      let res: { ok: boolean; json: () => Promise<unknown> };
      try {
        res = await fakeFetch(url);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Network down';
        return { ok: false, error: new NetworkError(url, message) };
      }

      if (!res.ok) {
        return { ok: false, error: new HttpError(url) };
      }

      let rawData: unknown;
      try {
        rawData = await res.json();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Body bukan JSON';
        return { ok: false, error: new NetworkError(url, message) };
      }

      const parsed = schema.safeParse(rawData);
      if (!parsed.success) {
        return { ok: false, error: new ValidationError(url, parsed.error.issues) };
      }

      return { ok: true, data: parsed.data };
    }

    const UserSchema = z.object({ id: z.number(), nama: z.string() });

    async function run() {
      const urls = ['/users/1', '/users/2', '/users/999', '/offline', '/rusak'];

      for (const url of urls) {
        const result = await safeFetchApi(url, UserSchema);

        if (result.ok) {
          console.info('Sukses:', result.data);
        } else {
          switch (result.error.kind) {
            case 'http':
              console.info(`HttpError (${result.error.url}): ${result.error.message}`);
              break;
            case 'validation': {
              const detail = result.error.issues.map((issue) => `${issue.path.join('.') || 'root'}: ${issue.message}`).join('; ');
              console.info(`ValidationError (${result.error.url}): ${detail}`);
              break;
            }
            case 'network':
              console.info(`NetworkError (${result.error.url}): ${result.error.message}`);
              break;
            default: {
              const _exhaustive: never = result.error;
              throw new Error(`Unhandled error kind: ${String(_exhaustive)}`);
            }
          }
        }
      }
    }

    run();
  });
});
