export interface SystemStatus {
    name: string;
    region: string;
    status: "Operational" | "Degraded" | "Maintenance";
}

export const SECURITY_PROTOCOLS = [
    "Все данные сессий и стейты доски изолированы и защищены на уровне клиента.",
    "Передача сквозных пакетов данных эмулирует архитектуру TLS 1.3 и алгоритм шифрования AES-256 корпоративного уровня.",
    "Система разработана с учетом базовых принципов стандартов безопасности данных ISO/IEC 27001."
];

export const API_CURL_EXAMPLE = `curl -X POST https://api.corecrm.com/v1/tasks \\
  -H "Authorization: Bearer JWT_TOKEN" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Новый лид с сайта",
    "priority": "high",
    "status": "todo"
  }'`;

export const INFRASTRUCTURE_SYSTEMS: SystemStatus[] = [
    { name: "API Gateway Cluster", region: "eu-central-1", status: "Operational" },
    { name: "PostgreSQL Replica Set", region: "aws-rds-multi-az", status: "Operational" },
    { name: "Vercel Edge Network", region: "global-cdn", status: "Operational" }
];