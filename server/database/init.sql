-- =====================================================================
-- mailPosta - v0.1 Cádiz
-- Esquema inicial de base de datos (PostgreSQL 13+)
-- =====================================================================

-- ---------------------------------------------------------------------
-- ESTRUCTURA 1: USUARIOS
-- ---------------------------------------------------------------------

CREATE TABLE roles (
    id         SERIAL PRIMARY KEY,
    nombre_rol VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE estados_usuario (
    id            SERIAL PRIMARY KEY,
    nombre_estado VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE usuarios (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nickname        VARCHAR(100)  NOT NULL UNIQUE,
    correo          VARCHAR(255)  NOT NULL UNIQUE,
    password_hash   VARCHAR(255)  NOT NULL,          -- bcrypt
    rol_id          INTEGER       NOT NULL REFERENCES roles(id),
    creado_en       TIMESTAMPTZ   NOT NULL DEFAULT NOW(),
    imagen_url      TEXT,                             -- ruta/URL del avatar
    estado_id       INTEGER       NOT NULL REFERENCES estados_usuario(id) DEFAULT 1,
    bloqueado_motivo TEXT                             -- razón si estado = blocked
);

CREATE INDEX idx_usuarios_correo ON usuarios (correo);

-- ---------------------------------------------------------------------
-- ESTRUCTURA 2: CORREOS
-- ---------------------------------------------------------------------

CREATE TABLE estados_correo (
    id            SERIAL PRIMARY KEY,
    nombre_estado VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE correos (
    id                    UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    remitente_id          UUID         REFERENCES usuarios(id) ON DELETE SET NULL,
    asunto                VARCHAR(500) NOT NULL DEFAULT '(Sin asunto)',
    cuerpo                TEXT         NOT NULL DEFAULT '',
    estado_id             INTEGER      NOT NULL REFERENCES estados_correo(id) DEFAULT 1,
    escrito_en            TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
    hilo_id               UUID,
    eliminado_remitente   BOOLEAN      NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_correos_remitente ON correos (remitente_id);
CREATE INDEX idx_correos_escrito   ON correos (escrito_en DESC);
CREATE INDEX idx_correos_hilo      ON correos (hilo_id);

CREATE TABLE correos_destinatarios (
    id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    correo_id        UUID        NOT NULL REFERENCES correos(id) ON DELETE CASCADE,
    destinatario_id  UUID        NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    tipo             VARCHAR(10) NOT NULL DEFAULT 'para' CHECK (tipo IN ('para', 'cc', 'cco')),
    leido            BOOLEAN     NOT NULL DEFAULT FALSE,
    leido_en         TIMESTAMPTZ,
    carpeta          VARCHAR(20) NOT NULL DEFAULT 'inbox' CHECK (carpeta IN ('inbox', 'spam', 'trash', 'archive')),
    importante       BOOLEAN     NOT NULL DEFAULT FALSE,
    UNIQUE (correo_id, destinatario_id)
);

CREATE INDEX idx_cdest_destinatario_carpeta ON correos_destinatarios (destinatario_id, carpeta);

CREATE TABLE archivos_adjuntos (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    correo_id       UUID         NOT NULL REFERENCES correos(id) ON DELETE CASCADE,
    nombre_archivo  VARCHAR(255) NOT NULL,
    dir_archivo     TEXT         NOT NULL,           -- ruta relativa en server/uploads
    tipo_mime       VARCHAR(100),
    tamano          BIGINT       NOT NULL DEFAULT 0  -- bytes
);

CREATE INDEX idx_adjuntos_correo ON archivos_adjuntos (correo_id);

-- ---------------------------------------------------------------------
-- ESTRUCTURA 3: REPORTES
-- ---------------------------------------------------------------------

CREATE TABLE motivos_reporte (
    id            SERIAL PRIMARY KEY,
    nombre_motivo VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE reportes (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporter_id   UUID        NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    reported_id   UUID        NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    motivo_id     INTEGER     NOT NULL REFERENCES motivos_reporte(id),
    descripcion   TEXT,
    estado        VARCHAR(20) NOT NULL DEFAULT 'pendiente'
                              CHECK (estado IN ('pendiente', 'revisado', 'descartado')),
    creado_en     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_reportes_reported ON reportes (reported_id);
CREATE INDEX idx_reportes_estado   ON reportes (estado);

-- =====================================================================
-- SEED (datos catálogo iniciales)
-- =====================================================================

INSERT INTO roles (nombre_rol) VALUES
    ('user'),
    ('moderator'),
    ('admin');

INSERT INTO estados_usuario (nombre_estado) VALUES
    ('pending'),
    ('active'),
    ('blocked'),
    ('paused');

INSERT INTO estados_correo (nombre_estado) VALUES
    ('sent'),
    ('pending'),
    ('draft');

INSERT INTO motivos_reporte (nombre_motivo) VALUES
    ('spam'),
    ('acoso'),
    ('contenido_inapropiado'),
    ('suplantacion'),
    ('otro');