export async function up(knex) {
  await knex.schema.createTable("partners", (table) => {
    table.uuid("id").primary().defaultTo(knex.fn.uuid());
    table.text("name").notNullable();
    table.enu("status", ["active", "disabled"]).notNullable().defaultTo("active");
    table.text("api_key_hash").notNullable().unique();
    table.text("exam_url_route").notNullable();
    table.timestamp("created_at", { useTz: true }).notNullable().defaultTo(knex.fn.now());
    table.timestamp("updated_at", { useTz: true }).notNullable().defaultTo(knex.fn.now());
  });

  await knex.schema.createTable("agent_builds", (table) => {
    table.uuid("id").primary().defaultTo(knex.fn.uuid());
    table.text("version").notNullable();
    table.text("os").notNullable();
    table.text("arch").notNullable();
    table.text("artifact_path").notNullable();
    table.text("sha256").notNullable();
    table.index(["os", "arch"]);
  });

  await knex.schema.createTable("device_bindings", (table) => {
    table.uuid("id").primary().defaultTo(knex.fn.uuid());
    table.text("public_key");
    table.text("attempt_id");
    table.uuid("partner_id").notNullable().references("partners.id");
    table.enu("status", ["pending", "connected", "ended", "interrupted"]).notNullable().defaultTo("pending");
    table.text("interrupt_reason");
    table.unique(["partner_id", "attempt_id"]);
  });
}

export async function down(knex) {
  await knex.schema.dropTable("device_bindings");
  await knex.schema.dropTable("agent_builds");
  await knex.schema.dropTable("partners");
}
