import React from 'react';
import { Button } from '@flowboard/ui';
import { useNotificationStore } from '../stores/notifications';

export const NotificationDemo: React.FC = () => {
  const { success, error, warning, info } = useNotificationStore();

  return (
    <div className="p-6 space-y-4">
      <h2 className="text-xl font-semibold mb-4">Notification System Demo</h2>
      <div className="grid grid-cols-2 gap-4">
        <Button
          onClick={() => success('Operation Successful', 'This is a success notification example')}
          className="bg-green-600 hover:bg-green-700"
        >
          Show Success Notification
        </Button>
        
        <Button
          onClick={() => error('Operation Failed', 'This is an error notification example', 8000)}
          className="bg-red-600 hover:bg-red-700"
        >
          Show Error Notification
        </Button>
        
        <Button
          onClick={() => warning('Warning', 'This is a warning notification example')}
          className="bg-yellow-600 hover:bg-yellow-700"
        >
          Show Warning Notification
        </Button>
        
        <Button
          onClick={() => info('Information', 'This is an info notification example')}
          className="bg-blue-600 hover:bg-blue-700"
        >
          Show Info Notification
        </Button>
      </div>
      
      <div className="mt-6 p-4 bg-neutral-100 rounded-lg">
        <h3 className="font-medium mb-2">Usage Instructions:</h3>
        <ul className="text-sm text-neutral-600 space-y-1">
          <li>• Notifications auto-dismiss after 5 seconds (error notifications after 8 seconds)</li>
          <li>• Click the X button to manually close notifications</li>
          <li>• Notifications appear in the top-right corner of the page</li>
          <li>• Multiple notifications can be displayed simultaneously</li>
        </ul>
      </div>
    </div>
  );
};
