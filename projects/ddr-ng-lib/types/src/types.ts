export type DdrModeButton = 'default' | 'save' | 'danger';

export type DdrTypeButton = 'button' | 'submit';

export type DdrToastStatus = 'info' | 'warning' | 'danger' | 'success';

export type DdrOrientation =
    | 'top-left'
    | 'top-right'
    | 'top-center'
    | 'bottom-left'
    | 'bottom-right'
    | 'bottom-center'
    | 'top'
    | 'right'
    | 'bottom'
    | 'left';

export type DdrOrientationDropdown = 'top' | 'bottom';

export type DdrLanguageDisplayMode = 'native' | 'both' | 'label';

export type DdrDatepickerView = 'day' | 'month' | 'year';

export type DdrDatepickerMonthPosition = 'first' | 'center' | 'last';

export type DdrAriaCurrent = 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false';

export type DdrOrientationToast = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

export type DdrOrientationDetail = 'top' | 'bottom' | 'left' | 'right';

export type DdrPositionDetail = 'left' | 'right';

export type DdrOrientationTooltip = 'top' | 'bottom' | 'left' | 'right';

export type DdrOrientationButtonSplit = 'bottom-right' | 'bottom-left' | 'top-left' | 'top-right';

export type DdrIconPositionButton = 'left' | 'right';

export type DdrModalType = 'confirm' | 'info' | 'no-buttons';

export type DdrSelectionModeCalendar = 'single' | 'multiple' | 'range';

export type DdrTypeInput = 'text' | 'email' | 'phone' | 'number' | 'url' | 'password' | 'hidden';

export type DdrSkeletonMode = 'card' | 'list' | 'graphic';

export type DdrSize = 'large' | 'medium' | 'small';

export type DdrInputError = "valid" | "error" | null;

export type DdrTheme = 'ddr-blue' | 'ddr-dark' | 'ddr-purple' | 'ddr-light';

export type DdrStatusBadge = 'info' | 'warning' | 'danger' | 'success';

export type DdrAutocompleteType =
    'on'
    | 'off'
    | 'username'
    | 'current-password'
    | 'new-password'
    | 'name'
    | 'given-name'
    | 'family-name'
    | 'email'
    | 'tel'
    | 'street-address'
    | 'address-line1'
    | 'address-line2'
    | 'postal-code'
    | 'country'
    | 'country-name';

export type DdrSafeType = 'html' | 'style' | 'url' | 'resourceUrl'

export type DdrPaginatorNavigationDisplay = 'icon' | 'text' | 'both';

export type DdrPaginatorAlignment = 'center' | 'left' | 'right';

export type DdrTableModeSort = null | 'ASC' | 'DESC';

export type DdrSlotStatus = 'no-available' | 'free' | 'busy' | 'not-bookable' | 'blocked';
