'use client';

import * as React from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { TrashIcon } from '@phosphor-icons/react/dist/ssr/Trash';
import dayjs from 'dayjs';

import { useDeviceMessages, useDeleteDeviceMessage, useSendDeviceMessage } from '@/hooks/queries/use-device-messages';
import { useUser } from '@/hooks/use-user';
import { isAdmin } from '@/lib/roles';
import type { Device } from '@/types/device';
import type { DeviceMessage } from '@/types/device-message';

export interface DeviceMessagesPanelProps {
  device: Device;
}

export function DeviceMessagesPanel({ device }: DeviceMessagesPanelProps): React.JSX.Element {
  const { user } = useUser();
  const canManageMessages = isAdmin(user?.role);
  const messagesQuery = useDeviceMessages(device.imei);
  const { mutate, isPending, error, reset } = useSendDeviceMessage();
  const {
    mutate: deleteMessage,
    isPending: isDeleting,
    error: deleteError,
    reset: resetDelete,
  } = useDeleteDeviceMessage();
  const [text, setText] = React.useState('');
  const [pendingDelete, setPendingDelete] = React.useState<DeviceMessage | null>(null);

  React.useEffect(() => {
    setText('');
    setPendingDelete(null);
    reset();
    resetDelete();
  }, [device.imei, reset, resetDelete]);

  const handleSend = (event: React.FormEvent): void => {
    event.preventDefault();
    const message = text.trim();

    if (!canManageMessages || !device.imei || !message) {
      return;
    }

    reset();
    mutate(
      { imei: device.imei, text: message },
      {
        onSuccess: () => {
          setText('');
        },
      }
    );
  };

  return (
    <Stack spacing={2}>
      <Stack spacing={0.5}>
        <Typography variant="subtitle1">{canManageMessages ? 'Message the handle' : 'Messages'}</Typography>
        <Typography color="text.secondary" variant="body2">
          {canManageMessages ? 'The handle shows this text.' : 'Messages sent to this handle.'}
        </Typography>
      </Stack>

      {canManageMessages ? (
        <Box component="form" onSubmit={handleSend}>
          <Stack spacing={2}>
            <TextField
              inputProps={{ maxLength: 500 }}
              label="Message"
              minRows={2}
              multiline
              onChange={(event) => {
                setText(event.target.value);
              }}
              placeholder="Поспішай, час минає"
              size="small"
              value={text}
            />
            <Box>
              <Button disabled={isPending || !text.trim() || !device.imei} type="submit" variant="contained">
                {isPending ? 'Sending…' : 'Send to handle'}
              </Button>
            </Box>
          </Stack>
        </Box>
      ) : null}

      {canManageMessages && error ? (
        <Alert severity="error">{error instanceof Error ? error.message : 'Failed to send message'}</Alert>
      ) : null}

      <MessageHistory
        key={device.imei}
        canDelete={canManageMessages}
        error={messagesQuery.error}
        isLoading={messagesQuery.isLoading}
        messages={messagesQuery.data}
        onDelete={setPendingDelete}
        onRetry={() => {
          void messagesQuery.refetch();
        }}
      />

      <Dialog
        onClose={() => {
          if (!isDeleting) {
            setPendingDelete(null);
          }
        }}
        open={canManageMessages && Boolean(pendingDelete)}
      >
        <DialogTitle>Delete message</DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            <Typography variant="body2">Delete this message? This cannot be undone.</Typography>
            {deleteError ? (
              <Alert severity="error">
                {deleteError instanceof Error ? deleteError.message : 'Failed to delete message'}
              </Alert>
            ) : null}
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button
            disabled={isDeleting}
            onClick={() => {
              setPendingDelete(null);
            }}
          >
            Cancel
          </Button>
          <Button
            color="error"
            disabled={isDeleting || !device.imei || !pendingDelete}
            onClick={() => {
              if (!canManageMessages || !device.imei || !pendingDelete) {
                return;
              }

              deleteMessage(
                { imei: device.imei, messageId: pendingDelete.id },
                {
                  onSuccess: () => {
                    setPendingDelete(null);
                  },
                }
              );
            }}
            variant="contained"
          >
            {isDeleting ? 'Deleting…' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
}

const VISIBLE_MESSAGE_COUNT = 1;

interface MessageHistoryProps {
  messages: DeviceMessage[] | undefined;
  error: unknown;
  isLoading: boolean;
  canDelete: boolean;
  onDelete: (message: DeviceMessage) => void;
  onRetry: () => void;
}

function MessageHistory({
  messages,
  error,
  isLoading,
  canDelete,
  onDelete,
  onRetry,
}: MessageHistoryProps): React.JSX.Element {
  const [showAll, setShowAll] = React.useState(false);

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
        <CircularProgress size={22} />
      </Box>
    );
  }

  if (error) {
    return (
      <Alert
        action={
          <Button color="inherit" onClick={onRetry} size="small">
            Retry
          </Button>
        }
        severity="error"
      >
        {error instanceof Error ? error.message : 'Failed to load messages'}
      </Alert>
    );
  }

  if (!messages?.length) {
    return (
      <Typography color="text.secondary" variant="body2">
        No messages have been sent to this handle.
      </Typography>
    );
  }

  const hiddenCount = messages.length - VISIBLE_MESSAGE_COUNT;
  const visibleMessages = showAll || hiddenCount <= 0 ? messages : messages.slice(0, VISIBLE_MESSAGE_COUNT);

  return (
    <Stack spacing={1}>
      <Stack divider={<Divider />} spacing={1.5}>
        {visibleMessages.map((message) => (
          <MessageRow canDelete={canDelete} key={message.id} message={message} onDelete={onDelete} />
        ))}
      </Stack>
      {hiddenCount > 0 ? (
        <Button
          onClick={() => {
            setShowAll((current) => !current);
          }}
          size="small"
          sx={{ alignSelf: 'flex-start', px: 0.5 }}
        >
          {showAll ? 'Show less' : `Show ${hiddenCount} more`}
        </Button>
      ) : null}
    </Stack>
  );
}

function MessageRow({
  message,
  canDelete,
  onDelete,
}: {
  message: DeviceMessage;
  canDelete: boolean;
  onDelete: (message: DeviceMessage) => void;
}): React.JSX.Element {
  const issuer = message.issuedBy.name || message.issuedBy.email;
  const issuedAt = dayjs(message.issuedAt).format('MMM D, YYYY HH:mm');

  return (
    <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
      <Stack spacing={0.5} sx={{ minWidth: 0 }}>
        <Typography variant="body2">{message.text}</Typography>
        <Typography color="text.secondary" variant="caption">
          Issued by {issuer} · {issuedAt}
        </Typography>
      </Stack>
      {canDelete ? (
        <IconButton
          aria-label="Delete message"
          onClick={() => {
            onDelete(message);
          }}
          size="small"
        >
          <TrashIcon />
        </IconButton>
      ) : null}
    </Stack>
  );
}
