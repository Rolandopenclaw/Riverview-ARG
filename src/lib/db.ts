/**
 * Database Connection Module
 *
 * This module provides a connection to the Neon PostgreSQL database
 * using Vercel Postgres (@vercel/postgres).
 *
 * The database stores contact form submissions and historical
 * recovery data for the application.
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
 * Type-safe query builder for counties, contact_submissions and historical_recoveries tables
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


  /**
   * Historical recoveries table queries
   */
  /**
   * Counties table queries
   */
  counties: {
    /**
     * Get all counties
     */
    getAll: () => sql`
      SELECT * FROM counties
      ORDER BY state, name
    `,

    /**
     * Get county by slug
     */
    getBySlug: (slug: string) => sql`
      SELECT * FROM counties WHERE slug = ${slug}
    `,

    /**
     * Get counties by state
     */
    getByState: (state: string) => sql`
      SELECT * FROM counties
      WHERE state = ${state}
      ORDER BY name
    `,

    /**
     * Get counties by state code
     */
    getByStateCode: (stateCode: string) => sql`
      SELECT * FROM counties
      WHERE state_code = ${stateCode}
      ORDER BY name
    `,

    /**
     * Get county by ID
     */
    getById: (id: number) => sql`
      SELECT * FROM counties WHERE id = ${id}
    `,

    /**
     * Search counties by name
     */
    searchByName: (searchTerm: string) => sql`
      SELECT * FROM counties
      WHERE name ILIKE ${'%' + searchTerm + '%'}
      ORDER BY state, name
      LIMIT 20
    `,
  },

  historicalRecoveries: {
    /**
     * Get all recoveries with optional filters
     */
    getAll: (filters?: {
      state?: string;
      county?: string;
      type?: 'received' | 'filing';
      startDate?: Date;
      endDate?: Date;
      limit?: number;
      offset?: number;
    }) => {
      let query = sql`SELECT * FROM historical_recoveries WHERE 1=1`;

      if (filters?.state) {
        query = sql`${query} AND state = ${filters.state}`;
      }

      if (filters?.county) {
        query = sql`${query} AND county = ${filters.county}`;
      }

      if (filters?.type) {
        query = sql`${query} AND type = ${filters.type}`;
      }

      if (filters?.startDate) {
        query = sql`${query} AND date >= ${filters.startDate}`;
      }

      if (filters?.endDate) {
        query = sql`${query} AND date <= ${filters.endDate}`;
      }

      query = sql`${query} ORDER BY date DESC`;

      if (filters?.limit) {
        query = sql`${query} LIMIT ${filters.limit}`;
        if (filters?.offset) {
          query = sql`${query} OFFSET ${filters.offset}`;
        }
      }

      return query;
    },

    /**
     * Get recoveries by state
     */
    getByState: (state: string, limit: number = 20) => sql`
      SELECT * FROM historical_recoveries
      WHERE state = ${state}
      ORDER BY date DESC
      LIMIT ${limit}
    `,

    /**
     * Get recoveries by county
     */
    getByCounty: (county: string, limit: number = 20) => sql`
      SELECT * FROM historical_recoveries
      WHERE county = ${county}
      ORDER BY date DESC
      LIMIT ${limit}
    `,

    /**
     * Get recent recoveries (homepage display)
     */
    getRecent: (limit: number = 10) => sql`
      SELECT * FROM historical_recoveries
      ORDER BY date DESC
      LIMIT ${limit}
    `,

    /**
     * Get recoveries by type
     */
    getByType: (type: 'received' | 'filing', limit: number = 20) => sql`
      SELECT * FROM historical_recoveries
      WHERE type = ${type}
      ORDER BY date DESC
      LIMIT ${limit}
    `,

    /**
     * Get statistics by year
     */
    getStatsByYear: () => sql`
      SELECT
        EXTRACT(YEAR FROM date) as year,
        type,
        COUNT(*) as count,
        SUM(amount) as total_amount,
        AVG(amount) as avg_amount
      FROM historical_recoveries
      GROUP BY EXTRACT(YEAR FROM date), type
      ORDER BY year DESC, type
    `,

    /**
     * Get statistics by state
     */
    getStatsByState: () => sql`
      SELECT
        state,
        COUNT(*) as count,
        SUM(amount) as total_amount,
        AVG(amount) as avg_amount
      FROM historical_recoveries
      GROUP BY state
      ORDER BY total_amount DESC
    `,

    /**
     * Get recovery by ID
     */
    getById: (id: number) => sql`
      SELECT * FROM historical_recoveries WHERE id = ${id}
    `,

    /**
     * Get total recovered amount
     */
    getTotalRecovered: () => sql`
      SELECT
        SUM(CASE WHEN type = 'received' THEN amount ELSE 0 END) as total_received,
        SUM(CASE WHEN type = 'filing' THEN amount ELSE 0 END) as total_filing,
        SUM(amount) as grand_total,
        COUNT(*) as total_count
      FROM historical_recoveries
    `,
  },
};
