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
 * Type-safe query builder for contact_submissions and chat tables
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
   * Chat sessions table queries
   */
  chatSessions: {
    /**
     * Create a new chat session
     */
    create: (data: {
      session_id: string;
      visitor_name?: string;
      visitor_email?: string;
      status?: string;
    }) => sql`
      INSERT INTO chat_sessions (
        session_id,
        visitor_name,
        visitor_email,
        status
      ) VALUES (
        ${data.session_id},
        ${data.visitor_name || null},
        ${data.visitor_email || null},
        ${data.status || 'active'}
      ) RETURNING id, session_id, created_at
    `,

    /**
     * Get session by session_id
     */
    getBySessionId: (session_id: string) => sql`
      SELECT * FROM chat_sessions WHERE session_id = ${session_id}
    `,

    /**
     * Get session by database ID
     */
    getById: (id: number) => sql`
      SELECT * FROM chat_sessions WHERE id = ${id}
    `,

    /**
     * Get all sessions with filters
     */
    getAll: (filters?: {
      status?: string;
      limit?: number;
      offset?: number;
    }) => {
      let query = sql`SELECT * FROM chat_sessions WHERE 1=1`;

      if (filters?.status) {
        query = sql`${query} AND status = ${filters.status}`;
      }

      if (filters?.limit) {
        query = sql`${query} ORDER BY last_activity DESC LIMIT ${filters.limit}`;
        if (filters?.offset) {
          query = sql`${query} OFFSET ${filters.offset}`;
        }
      }

      return query;
    },

    /**
     * Update session status
     */
    updateStatus: (session_id: string, status: string) => sql`
      UPDATE chat_sessions
      SET status = ${status}, updated_at = CURRENT_TIMESTAMP
      WHERE session_id = ${session_id}
      RETURNING *
    `,

    /**
     * Update visitor info
     */
    updateVisitorInfo: (session_id: string, data: {
      visitor_name?: string;
      visitor_email?: string;
    }) => sql`
      UPDATE chat_sessions
      SET
        visitor_name = COALESCE(${data.visitor_name || null}, visitor_name),
        visitor_email = COALESCE(${data.visitor_email || null}, visitor_email),
        updated_at = CURRENT_TIMESTAMP
      WHERE session_id = ${session_id}
      RETURNING *
    `,

    /**
     * Delete session by session_id
     */
    delete: (session_id: string) => sql`
      DELETE FROM chat_sessions WHERE session_id = ${session_id}
    `,
  },

  /**
   * Chat messages table queries
   */
  chatMessages: {
    /**
     * Insert a new message
     */
    insert: (data: {
      session_id: string;
      role: string;
      content: string;
      metadata?: object;
    }) => sql`
      INSERT INTO chat_messages (
        session_id,
        role,
        content,
        metadata
      ) VALUES (
        ${data.session_id},
        ${data.role},
        ${data.content},
        ${data.metadata ? JSON.stringify(data.metadata) : '{}'}::jsonb
      ) RETURNING id, timestamp
    `,

    /**
     * Get all messages for a session
     */
    getBySessionId: (session_id: string) => sql`
      SELECT * FROM chat_messages
      WHERE session_id = ${session_id}
      ORDER BY timestamp ASC
    `,

    /**
     * Get messages by role
     */
    getByRole: (session_id: string, role: string) => sql`
      SELECT * FROM chat_messages
      WHERE session_id = ${session_id} AND role = ${role}
      ORDER BY timestamp ASC
    `,

    /**
     * Get recent messages (last N)
     */
    getRecent: (session_id: string, limit: number = 50) => sql`
      SELECT * FROM chat_messages
      WHERE session_id = ${session_id}
      ORDER BY timestamp DESC
      LIMIT ${limit}
    `,

    /**
     * Delete message by ID
     */
    delete: (id: number) => sql`
      DELETE FROM chat_messages WHERE id = ${id}
    `,

    /**
     * Delete all messages for a session
     */
    deleteBySessionId: (session_id: string) => sql`
      DELETE FROM chat_messages WHERE session_id = ${session_id}
    `,
  },

  /**
   * Historical recoveries table queries
   */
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
