/**
 * @param {import('knex').Knex} knex
 */
export async function up(knex) {
    await knex.schema.createTable('player_data', (table) => {
        table.string('user_id', 36).notNullable().references('id').inTable('users').onDelete('CASCADE');
        table.string('slammers', 64);
        table.string('badges', 64);
        table.integer('pokebucks', 64).notNullable();
        table.primary(['user_id']); 
    });

    await knex.schema.createTable('badges', (table) => {
        table.string('user_id', 36).notNullable().references('id').inTable('users').onDelete('CASCADE');
        table.string('badge_name', 64).notNullable();
        table.primary(['user_id', 'badge_name']);    
    });
}

/**
 * @param {import('knex').Knex} knex
 */

export async function down(knex) {
    await knex.schema.dropTableIfExists('badges');
    await knex.schema.dropTableIfExists('player_data');
}
