import React, { useState } from 'react';
import { Panel, FlexRow, FlexCell, FlexSpacer, Text, IconButton, LinkButton, Avatar, Tooltip } from '@epam/uui';
import { ReactComponent as HelpIcon } from '@epam/assets/icons/common/notification-help-outline-18.svg';
import { ReactComponent as InfoIcon } from '@epam/assets/icons/common/notification-info-outline-12.svg';
import { ReactComponent as ChatIcon } from '@epam/assets/icons/common/communication-chat-outline-18.svg';
import { ReactComponent as MailIcon } from '@epam/assets/icons/common/communication-mail-outline-18.svg';
import styles from './PeopleWhoMayHelp.module.scss';

export interface SupportPerson {
    id: string;
    name: string;
    title: string;
    avatarUrl: string;
    email?: string;
    chatLink?: string;
}

export interface SupportCategory {
    id: string;
    label: string;
    tooltip: string;
    people: SupportPerson[];
}

export interface PeopleWhoMayHelpProps {
    categories: SupportCategory[];
    totalCount: number;
    className?: string;
    onShowAll?: () => void;
    onContactChat?: (person: SupportPerson) => void;
    onContactEmail?: (person: SupportPerson) => void;
}

export const PeopleWhoMayHelp: React.FC<PeopleWhoMayHelpProps> = ({
    categories,
    totalCount,
    className,
    onShowAll,
    onContactChat,
    onContactEmail,
}) => {
    const [expanded, setExpanded] = useState(false);

    const handleShowAll = () => {
        setExpanded(!expanded);
        onShowAll?.();
    };

    const visibleCategories = expanded ? categories : categories.map(cat => ({
        ...cat,
        people: cat.people.slice(0, 1),
    }));

    return (
        <Panel
            cx={[styles.widgetContainer, className]}
            background="surface-main"
            shadow
            rawProps={{ 'data-testid': 'people-who-may-help-widget' }}
        >
            {/* Header */}
            <FlexRow alignItems="center" cx={styles.header}>
                <Text fontSize="18" lineHeight="24" fontWeight="600" color="primary">
                    People who may help
                </Text>
                <FlexSpacer />
                <Tooltip content="Your support network: curators, trainers, and mentors assigned to help you" placement="bottom">
                    <IconButton
                        icon={HelpIcon}
                        color="neutral"
                        onClick={() => {}}
                        rawProps={{ 'aria-label': 'Help' }}
                    />
                </Tooltip>
            </FlexRow>

            {/* Categories */}
            {visibleCategories.map((category) => (
                <div key={category.id} className={styles.categorySection} data-testid={`category-${category.id}`}>
                    {/* Category Label */}
                    <FlexRow alignItems="center" spacing="6" cx={styles.categoryHeader}>
                        <Text fontSize="12" lineHeight="18" fontWeight="600" color="secondary" cx={styles.categoryLabel}>
                            {category.label}
                        </Text>
                        <Tooltip content={category.tooltip} placement="top">
                            <IconButton
                                icon={InfoIcon}
                                color="neutral"
                                size="18"
                                onClick={() => {}}
                                rawProps={{ 'aria-label': `${category.label} info` }}
                            />
                        </Tooltip>
                    </FlexRow>

                    {/* People in this category */}
                    {category.people.map((person) => (
                        <FlexRow
                            key={person.id}
                            alignItems="center"
                            spacing="12"
                            cx={styles.personRow}
                            rawProps={{ 'data-testid': `person-${person.id}` }}
                        >
                            <Avatar
                                img={person.avatarUrl}
                                alt={person.name}
                                size="36"
                            />
                            <FlexCell grow={1} minWidth={0}>
                                <Text fontSize="14" lineHeight="18" color="info" cx={styles.personName}>
                                    {person.name}
                                </Text>
                                <Text fontSize="12" lineHeight="18" color="secondary" cx={styles.personTitle}>
                                    {person.title}
                                </Text>
                            </FlexCell>
                            <FlexRow spacing="6" cx={styles.actionIcons}>
                                <Tooltip content="Send message" placement="top">
                                    <IconButton
                                        icon={ChatIcon}
                                        color="neutral"
                                        onClick={() => onContactChat?.(person)}
                                        rawProps={{ 'aria-label': `Message ${person.name}` }}
                                    />
                                </Tooltip>
                                <Tooltip content="Send email" placement="top">
                                    <IconButton
                                        icon={MailIcon}
                                        color="neutral"
                                        onClick={() => onContactEmail?.(person)}
                                        rawProps={{ 'aria-label': `Email ${person.name}` }}
                                    />
                                </Tooltip>
                            </FlexRow>
                        </FlexRow>
                    ))}
                </div>
            ))}

            {/* Show All Link */}
            {totalCount > categories.length && (
                <FlexRow cx={styles.showAllRow} alignItems="center">
                    <FlexSpacer />
                    <LinkButton
                        caption={expanded ? 'Show Less' : `Show All ${totalCount}`}
                        onClick={handleShowAll}
                        size="30"
                    />
                    <FlexSpacer />
                </FlexRow>
            )}
        </Panel>
    );
};

export default PeopleWhoMayHelp;
