/**
 * Database Connection Module
 *
 * This module provides a connection to the Neon PostgreSQL database
 * using Vercel Postgres (@vercel/postgres).
 *
 * The database stores employer contact form submissions and other
 * application data.
 *
 * Environment Variables Required:
 * - DATABASE_URL: PostgreSQL connection string with SSL
 * - POSTGRES_URL: Alternative connection string (Vercel format)
 */

import { sql } from '@vercel/postgres';

/**
 * Database connection object
 * Exported for use in API routes and server components
 */
export { sql };

/**
 * Database health check
 * Returns true if connection is successful
 */
export async function checkDatabaseConnection(): Promise<boolean> {
  try {
    const result = await sql`SELECT 1 as health_check`;
    return result.rows.length > 0;
  } catch (error) {
    console.error('Database connection failed:', error);
    return false;
  }
}

/**
 * Execute a raw SQL query with error handling
 *
 * @param queryTemplate - SQL query template
 * @param values - Query parameter values
 * @returns Query result or null on error
 */
export async function executeQuery<T = any>(
  queryTemplate: TemplateStringsArray,
  ...values: any[]
): Promise<T | null> {
  try {
    const result = await sql.query(queryTemplate, ...values);
    return result as T;
  } catch (error) {
    console.error('Database query error:', error);
    return null;
  }
}

/**
 * Type-safe query builder for contact_submissions table
 */
export const db = {
  /**
   * Get current timestamp from database
   */
  now: () => sql`CURRENT_TIMESTAMP`,

  /**
   * Contact submissions table queries
   */
  contactSubmissions: {
    /**
     * Insert a new contact submission
     */
    insert: (data: {
      company_name: string;
      contact_name: string;
      email: string;
      phone?: string;
      requirements: string;
      status?: string;
    }) => sql`
      INSERT INTO contact_submissions (
        company_name,
        contact_name,
        email,
        phone,
        requirements,
        status
      ) VALUES (
        ${data.company_name},
        ${data.contact_name},
        ${data.email},
        ${data.phone || null},
        ${data.requirements},
        ${data.status || 'pending'}
      ) RETURNING id, company_name, contact_name, email, submitted_at
    `,

    /**
     * Get all submissions with optional filters
     */
    getAll: (filters?: {
      status?: string;
      limit?: number;
      offset?: number;
    }) => {
      let query = sql`SELECT * FROM contact_submissions WHERE 1=1`;
      const params: any[] = [];

      if (filters?.status) {
        query = sql`${query} AND status = ${filters.status}`;
      }

      if (filters?.limit) {
        query = sql`${query} ORDER BY submitted_at DESC LIMIT ${filters.limit}`;
        if (filters?.offset) {
          query = sql`${query} OFFSET ${filters.offset}`;
        }
      }

      return query;
    },

    /**
     * Get submission by ID
     */
    getById: (id: number) => sql`
      SELECT * FROM contact_submissions WHERE id = ${id}
    `,

    /**
     * Update submission status
     */
    updateStatus: (id: number, status: string) => sql`
      UPDATE contact_submissions
      SET status = ${status}, updated_at = CURRENT_TIMESTAMP
      WHERE id = ${id}
      RETURNING *
    `,

    /**
     * Delete submission by ID
     */
    delete: (id: number) => sql`
      DELETE FROM contact_submissions WHERE id = ${id}
    `,
  },
};
