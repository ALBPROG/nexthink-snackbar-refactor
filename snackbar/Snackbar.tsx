import React, { useState } from 'react';
import { SnackBarProps, Announcement } from './SnackBar.types';

const SnackBar = ({
  id,
  message,
  announcements = [],
  closable = false,
  variant = "default",
  classNames,
}: SnackBarProps) => {
	const [isVisible, setIsVisible] = useState(true);

	if (!isVisible) {
		return null;
	}

	// Use the first announcement when provided; otherwise fall back to the base message props.
	const activeAnnouncement: Announcement | undefined = announcements[0];
	const overlineText = activeAnnouncement?.overline;
	const messageText = activeAnnouncement?.message ?? message ?? "";

	const handleClose = () => {
		setIsVisible(false);
	};

	// Super large uses a dedicated layout with a header and a dismiss action.
	if (variant === 'super_large') {
		return (
			<section
				className={classNames.root}
				data-id={id}
				data-variant={variant}
				role="status"
				aria-live="polite"
				aria-atomic="true"
			>
				<div className={classNames.container}>
					<header className="mb-2">
						<div className={classNames.overline}>
							{overlineText ?? "Announcement"}
						</div>
					</header>

					<div className={classNames.content}>
						<div className={classNames.message}>{messageText}</div>

						{closable && (
							<div className="flex justify-end">
								<button
									type="button"
									className={classNames.close}
									onClick={handleClose}
									aria-label="Dismiss notification"
								>
									Dismiss
								</button>
							</div>
						)}
					</div>
				</div>
			</section>
		);
	}

	// Default, dark, light, and compact variants share the same layout.
	return (
		<section
			className={classNames.root}
			data-id={id}
			data-variant={variant}
			role="status"
			aria-live="polite"
			aria-atomic="true"
		>
			<div className={classNames.container}>
				<div className={classNames.content}>
					{overlineText && (
						<div className={classNames.overline}>{overlineText}</div>
					)}

					<div className={classNames.message}>{messageText}</div>
				</div>

				{closable && (
					<button
						type="button"
						className={classNames.close}
						onClick={handleClose}
						aria-label="Dismiss notification"
					>
						<span aria-hidden="true">✕</span>
					</button>
				)}
			</div>
		</section>
	);
};

export default SnackBar;
