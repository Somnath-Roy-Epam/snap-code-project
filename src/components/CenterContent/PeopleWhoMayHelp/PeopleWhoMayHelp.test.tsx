import React from 'react';
import { renderWithContextAsync, screen, fireEvent } from '@epam/uui-test-utils';
import '@testing-library/jest-dom';
import { PeopleWhoMayHelp, SupportCategory } from './PeopleWhoMayHelp';

const mockCategories: SupportCategory[] = [
    {
        id: 'curator',
        label: 'CURATOR',
        tooltip: 'Your assigned curator for guidance and oversight',
        people: [
            {
                id: 'curator-1',
                name: 'Andry Mahomedov',
                title: 'Experience Design Manager',
                avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=andry',
                email: 'andry_mahomedov@epam.com',
                chatLink: 'https://teams.microsoft.com/l/chat/0/0?users=andry_mahomedov@epam.com',
            },
        ],
    },
    {
        id: 'trainers',
        label: 'TRAINERS',
        tooltip: 'Trainers providing technical and soft-skill sessions',
        people: [
            {
                id: 'trainer-1',
                name: 'Mykhaylo Klarkov',
                title: 'Director, Experience Design',
                avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=mykhaylo',
                email: 'mykhaylo_klarkov@epam.com',
            },
        ],
    },
    {
        id: 'mentors',
        label: 'MENTORS',
        tooltip: 'Mentors for day-to-day help and career advice',
        people: [
            {
                id: 'mentor-1',
                name: 'Alex Holovyatynskyi',
                title: 'Senior People Advisory Specialist',
                avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
                email: 'alex_holovyatynskyi@epam.com',
            },
        ],
    },
];

describe('PeopleWhoMayHelp', () => {
    const defaultProps = {
        categories: mockCategories,
        totalCount: 6,
    };

    it('renders the widget with title and help icon', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByText('People who may help')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Help' })).toBeInTheDocument();
    });

    it('renders all category labels', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByText('CURATOR')).toBeInTheDocument();
        expect(screen.getByText('TRAINERS')).toBeInTheDocument();
        expect(screen.getByText('MENTORS')).toBeInTheDocument();
    });

    it('renders person names and titles', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByText('Andry Mahomedov')).toBeInTheDocument();
        expect(screen.getByText('Experience Design Manager')).toBeInTheDocument();
        expect(screen.getByText('Mykhaylo Klarkov')).toBeInTheDocument();
        expect(screen.getByText('Alex Holovyatynskyi')).toBeInTheDocument();
    });

    it('renders contact action icons for each person', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByRole('button', { name: 'Message Andry Mahomedov' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Email Andry Mahomedov' })).toBeInTheDocument();
    });

    it('renders Show All link with correct count', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByText('Show All 6')).toBeInTheDocument();
    });

    it('calls onContactChat when chat icon is clicked', async () => {
        const onContactChat = jest.fn();
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} onContactChat={onContactChat} />);
        fireEvent.click(screen.getByRole('button', { name: 'Message Andry Mahomedov' }));
        expect(onContactChat).toHaveBeenCalledWith(mockCategories[0].people[0]);
    });

    it('calls onContactEmail when email icon is clicked', async () => {
        const onContactEmail = jest.fn();
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} onContactEmail={onContactEmail} />);
        fireEvent.click(screen.getByRole('button', { name: 'Email Andry Mahomedov' }));
        expect(onContactEmail).toHaveBeenCalledWith(mockCategories[0].people[0]);
    });

    it('toggles expanded text when Show All is clicked', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        const showAllButton = screen.getByText('Show All 6');
        fireEvent.click(showAllButton);
        expect(screen.getByText('Show Less')).toBeInTheDocument();
    });

    it('has correct test id on widget container', async () => {
        await renderWithContextAsync(<PeopleWhoMayHelp {...defaultProps} />);
        expect(screen.getByTestId('people-who-may-help-widget')).toBeInTheDocument();
    });
});
