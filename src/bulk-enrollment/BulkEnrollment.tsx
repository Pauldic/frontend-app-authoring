import React, { useCallback } from 'react';
import { useSelector } from 'react-redux';
import {
  Container,
  Icon,
  Layout,
  Row,
} from '@openedx/paragon';
import { Error } from '@openedx/paragon/icons';
import { useIntl } from '@edx/frontend-platform/i18n';
import { StudioFooterSlot } from '@edx/frontend-component-footer';
import { getConfig } from '@edx/frontend-platform';

import Loading from '../generic/Loading';
import { getLoadingStatuses, getStudioHomeData } from '../studio-home/data/selectors';
import InternetConnectionAlert from '../generic/internet-connection-alert';
import Header from '../header';
import SubHeader from '../generic/sub-header/SubHeader';
import HomeSidebar from '../studio-home/home-sidebar';
import OrganizationSection from '../studio-home/organization-section';
import VerifyEmailLayout from '../studio-home/verify-email-layout';
import messages from '../studio-home/messages';
import { useStudioHome } from '../studio-home/hooks';
import AlertMessage from '../generic/alert-message';
import CoursesEnrollment from './index';
import { RequestStatus } from '../data/constants';

const BulkEnrollment = () => {
  const intl = useIntl();

  const isPaginationCoursesEnabled = getConfig().ENABLE_HOME_PAGE_COURSE_API_V2;
  const {
    isLoadingPage,
    isFailedLoadingPage,
    studioHomeData,
    isShowProcessing,
    anyQueryIsFailed,
    anyQueryIsPending,
    showNewCourseContainer,
    isShowOrganizationDropdown,
    isFiltered,
  } = useStudioHome();

  const {
    userIsActive,
  } = studioHomeData;

  if (isLoadingPage && !isFiltered) {
    return (<Loading />);
  }

  const {
    courses,
    numPages,
    coursesCount,
  } = useSelector(getStudioHomeData);

  const {
    courseLoadingStatus,
  } = useSelector(getLoadingStatuses);

  const isLoadingCourses = courseLoadingStatus === RequestStatus.IN_PROGRESS;
  const isFailedCoursesPage = courseLoadingStatus === RequestStatus.FAILED;

  const getMainBody = () => {
    if (isFailedLoadingPage) {
      return (
        <AlertMessage
          variant="danger"
          description={(
            <Row className="m-0 align-items-center">
              <Icon src={Error} className="text-danger-500 mr-1" />
              <span>{intl.formatMessage(messages.homePageLoadFailedMessage)}</span>
            </Row>
          )}
        />
      );
    }
    if (!userIsActive) {
      return <VerifyEmailLayout />;
    }
    return (
      <Layout
        lg={[{ span: 9 }, { span: 3 }]}
        md={[{ span: 9 }, { span: 3 }]}
        sm={[{ span: 9 }, { span: 3 }]}
        xs={[{ span: 9 }, { span: 3 }]}
        xl={[{ span: 9 }, { span: 3 }]}
      >
        <Layout.Element>
          <section>
            {isShowOrganizationDropdown && <OrganizationSection />}
            <CoursesEnrollment
              coursesDataItems={courses}
              showNewCourseContainer={showNewCourseContainer}
              onClickNewCourse={ () => void(false) }
              isShowProcessing={isShowProcessing && !isFiltered}
              isLoading={isLoadingCourses}
              isFailed={isFailedCoursesPage}
              numPages={numPages}
              coursesCount={coursesCount}
              isEnabledPagination={isPaginationCoursesEnabled}
            />
          </section>
        </Layout.Element>
        <Layout.Element>
          <HomeSidebar />
        </Layout.Element>
      </Layout>
    );
  };

  return (
    <>
      <Header isHiddenMainMenu />
      <Container size="xl" className="p-4 mt-3">
        <section className="mb-4">
          <article className="studio-bulk-enrollment-header">
            <section>
              <SubHeader title={intl.formatMessage(messages.bulkEnrollmentBtnText)} />
            </section>
          </article>
          {getMainBody()}
        </section>
      </Container>
      <div className="alert-toast">
        <InternetConnectionAlert
          isFailed={anyQueryIsFailed}
          isQueryPending={anyQueryIsPending}
        />
      </div>
      <StudioFooterSlot />
    </>
  );
};

export default BulkEnrollment;
