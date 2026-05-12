interface TeamsMessage {
  title: string;
  description: string;
  status: 'success' | 'error' | 'warning';
  timestamp: string;
  details?: Record<string, any>;
}

const STATUS_COLORS = {
  success: '28a745',
  error: 'dc3545',
  warning: 'ffc107',
};

export async function sendTeamsNotification(message: TeamsMessage): Promise<void> {
  const webhookUrl = process.env.TEAMS_WEBHOOK_URL;

  if (!webhookUrl) {
    console.log('[Zaya Monitor] Teams webhook URL not configured, logging to console instead');
    console.log('[Zaya Monitor]', message);
    return;
  }

  const color = STATUS_COLORS[message.status];
  
  const payload = {
    '@type': 'MessageCard',
    '@context': 'https://schema.org/extensions',
    summary: `${message.title} - ${message.status.toUpperCase()}`,
    themeColor: color,
    sections: [
      {
        activityTitle: message.title,
        activitySubtitle: `Status: ${message.status.toUpperCase()}`,
        facts: [
          {
            name: 'Timestamp',
            value: message.timestamp,
          },
          {
            name: 'Description',
            value: message.description,
          },
          ...(message.details
            ? Object.entries(message.details).map(([key, value]) => ({
                name: key,
                value: String(value),
              }))
            : []),
        ],
        markdown: true,
      },
    ],
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const body = await response.text().catch(() => '');
      console.error(
        '[Zaya Monitor] Failed to send Teams notification:',
        response.status,
        response.statusText,
        body ? `— ${body.slice(0, 500)}` : ''
      );
    }
  } catch (error) {
    console.error('[Zaya Monitor] Error sending Teams notification:', error);
  }
}
